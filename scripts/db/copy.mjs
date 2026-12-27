// Copies every row of the CMS from one database to another, keeping IDs, so links between
// pages, projects, team and images survive. Works between SQLite files (file:…), Turso (libsql://…)
// and Postgres (postgres://…, e.g. Supabase) in any direction.
//
// The target must already have the tables (Postgres: `payload migrate`; SQLite: created by Payload on start).
// Tables or columns the source doesn't have (an older schema) are skipped and reported; the target keeps
// their defaults. The target must be empty unless `replace` is set, so nothing is ever overwritten by accident.
import pg from 'pg'
import { createClient } from '@libsql/client'

const SKIP = new Set(['payload_migrations'])
const q = (name) => `"${name.replace(/"/g, '""')}"`

/** A tiny common interface over Postgres and SQLite/libsql. */
export async function connect(url) {
  if (/^postgres(ql)?:\/\//.test(url)) {
    const client = new pg.Client({ connectionString: url, ssl: /localhost|127\.0\.0\.1/.test(url) ? false : { rejectUnauthorized: false } })
    await client.connect()
    return {
      kind: 'pg',
      label: url.replace(/\/\/([^:@/]+):[^@]*@/, '//$1:***@'),
      run: async (sql, params = []) => (await client.query(sql, params)).rows,
      async tables() {
        const rows = await this.run(`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE'`)
        return rows.map((r) => r.table_name)
      },
      async columns(t) {
        const rows = await this.run(`SELECT column_name, data_type FROM information_schema.columns WHERE table_schema = 'public' AND table_name = $1 ORDER BY ordinal_position`, [t])
        return rows.map((r) => ({ name: r.column_name, type: r.data_type.toLowerCase() }))
      },
      async refs(t) {
        const rows = await this.run(
          `SELECT DISTINCT ccu.table_name AS ref FROM information_schema.table_constraints tc
           JOIN information_schema.constraint_column_usage ccu ON tc.constraint_name = ccu.constraint_name AND tc.table_schema = ccu.table_schema
           WHERE tc.constraint_type = 'FOREIGN KEY' AND tc.table_schema = 'public' AND tc.table_name = $1`, [t])
        return rows.map((r) => r.ref)
      },
      param: (i) => `$${i}`,
      close: () => client.end(),
    }
  }
  const client = createClient({ url, authToken: process.env.LIBSQL_AUTH_TOKEN || undefined })
  return {
    kind: 'sqlite',
    label: url,
    run: async (sql, params = []) => (await client.execute({ sql, args: params })).rows,
    async tables() {
      const rows = await this.run(`SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '\\_\\_%' ESCAPE '\\'`)
      return rows.map((r) => r.name)
    },
    async columns(t) {
      return (await this.run(`PRAGMA table_info(${q(t)})`)).map((r) => ({ name: r.name, type: String(r.type).toLowerCase() }))
    },
    async refs(t) {
      return [...new Set((await this.run(`PRAGMA foreign_key_list(${q(t)})`)).map((r) => r.table))]
    },
    param: () => '?',
    close: () => client.close(),
  }
}

/**
 * Supabase serves every table in "public" through its web API to anyone holding the project's public key.
 * Row level security with no policies shuts that door; the site connects as the tables' owner and is unaffected.
 * Safe to run again after every migration.
 */
export async function lockDownSupabase(url, log = console.log) {
  const db = await connect(url)
  try {
    if (db.kind !== 'pg') return
    const open = await db.run(`SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND NOT rowsecurity`)
    for (const { tablename } of open) await db.run(`ALTER TABLE ${q(tablename)} ENABLE ROW LEVEL SECURITY`)
    log(`row level security: switched on for ${open.length} tables (public web API can't read or write them)`)
  } finally {
    await db.close()
  }
}

/** Convert one value from the source into what the target column expects. */
function convert(v, type, target) {
  if (v === null || v === undefined) return null
  if (typeof v === 'bigint') v = Number(v)
  if (target === 'pg') {
    if (type === 'boolean') return v === true || v === 1 || v === '1' || v === 'true'
    if (type === 'json' || type === 'jsonb') return typeof v === 'string' ? v : JSON.stringify(v)
    return v
  }
  if (typeof v === 'boolean') return v ? 1 : 0
  if (v instanceof Date) return v.toISOString()
  if (typeof v === 'object') return JSON.stringify(v)
  if (typeof v === 'string' && /^(integer|real|numeric)/.test(type) && v !== '' && !isNaN(Number(v))) return Number(v)
  return v
}

/** Parents before children, so foreign keys are satisfied while inserting. */
function order(tables, refs) {
  const done = new Set(), out = []
  const visit = (t, path = new Set()) => {
    if (done.has(t) || path.has(t)) return
    path.add(t)
    for (const r of refs.get(t) || []) if (r !== t && tables.includes(r)) visit(r, path)
    done.add(t)
    out.push(t)
  }
  for (const t of tables) visit(t)
  return out
}

export async function copyDatabase({ from, to, replace = false, log = console.log }) {
  const src = await connect(from)
  const dst = await connect(to)
  try {
    const srcTables = new Set((await src.tables()).filter((t) => !SKIP.has(t)))
    const dstTables = (await dst.tables()).filter((t) => !SKIP.has(t))
    if (!dstTables.length) throw new Error(`The target has no tables yet. Create them first (Postgres: payload migrate).`)

    // Never overwrite data by accident.
    const filled = []
    for (const t of dstTables) if (Number((await dst.run(`SELECT COUNT(*) AS n FROM ${q(t)}`))[0].n) > 0) filled.push(t)
    if (filled.length && !replace) throw new Error(`The target already has data (${filled.slice(0, 5).join(', ')}${filled.length > 5 ? '…' : ''}). Nothing was changed. Re-run with --replace to empty it first.`)

    const refs = new Map()
    for (const t of dstTables) refs.set(t, await dst.refs(t))
    const plan = order(dstTables, refs)

    if (dst.kind === 'pg') {
      await dst.run('BEGIN')
      if (filled.length) await dst.run(`TRUNCATE ${dstTables.map(q).join(', ')} RESTART IDENTITY CASCADE`)
    } else {
      await dst.run('PRAGMA foreign_keys = OFF')
      for (const t of [...plan].reverse()) if (filled.includes(t)) await dst.run(`DELETE FROM ${q(t)}`)
    }

    const report = { copied: {}, missingTables: [], missingColumns: {} }
    for (const t of plan) {
      if (!srcTables.has(t)) { report.missingTables.push(t); continue }
      const srcCols = new Set((await src.columns(t)).map((c) => c.name))
      const cols = (await dst.columns(t)).filter((c) => srcCols.has(c.name))
      const lost = (await dst.columns(t)).filter((c) => !srcCols.has(c.name)).map((c) => c.name)
      if (lost.length) report.missingColumns[t] = lost
      const rows = await src.run(`SELECT ${cols.map((c) => q(c.name)).join(', ')} FROM ${q(t)}`)
      const per = Math.max(1, Math.floor(20000 / cols.length))
      for (let i = 0; i < rows.length; i += per) {
        const batch = rows.slice(i, i + per)
        const params = []
        const values = batch.map((r) => `(${cols.map((c) => { params.push(convert(r[c.name], c.type, dst.kind)); return dst.param(params.length) }).join(', ')})`)
        await dst.run(`INSERT INTO ${q(t)} (${cols.map((c) => q(c.name)).join(', ')}) VALUES ${values.join(', ')}`, params)
      }
      report.copied[t] = rows.length
    }

    if (dst.kind === 'pg') {
      // New rows must continue after the copied IDs.
      for (const t of plan) {
        const [seq] = await dst.run(`SELECT pg_get_serial_sequence($1, 'id') AS s`, [q(t)]).catch(() => [{}])
        if (seq?.s) await dst.run(`SELECT setval($1, COALESCE((SELECT MAX(id) FROM ${q(t)}), 1), (SELECT MAX(id) FROM ${q(t)}) IS NOT NULL)`, [seq.s])
      }
      await dst.run('COMMIT')
    } else {
      await dst.run('PRAGMA foreign_keys = ON')
    }

    // Check: every copied table has the same number of rows on both sides.
    const mismatched = []
    for (const [t, n] of Object.entries(report.copied)) {
      const m = Number((await dst.run(`SELECT COUNT(*) AS n FROM ${q(t)}`))[0].n)
      if (m !== n) mismatched.push(`${t}: ${n} → ${m}`)
    }
    if (mismatched.length) throw new Error(`Row counts differ after copying: ${mismatched.join('; ')}`)

    const total = Object.values(report.copied).reduce((a, b) => a + b, 0)
    log(`copied ${total} rows in ${Object.keys(report.copied).length} tables: ${src.label} → ${dst.label}`)
    if (report.missingTables.length) log(`not in the source (left empty): ${report.missingTables.join(', ')}`)
    for (const [t, c] of Object.entries(report.missingColumns)) log(`columns not in the source, defaults kept: ${t}.${c.join(`, ${t}.`)}`)
    return report
  } catch (err) {
    if (dst.kind === 'pg') await dst.run('ROLLBACK').catch(() => {})
    throw err
  } finally {
    await src.close()
    await dst.close()
  }
}
