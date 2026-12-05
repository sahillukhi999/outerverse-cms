// Converts Payload migrations (src/migrations/*.ts) into the plain SQL files that
// Netlify Database applies automatically on every deploy (netlify/database/migrations/*.sql).
//
// After changing collections or blocks:
//   1. npx payload migrate:create <name>     (needs DATABASE_URL pointing at any Postgres)
//   2. npm run migrations:netlify
//   3. commit both folders and deploy
import fs from 'node:fs'
import path from 'node:path'

const src = path.resolve('src/migrations')
const out = path.resolve('netlify/database/migrations')
fs.mkdirSync(out, { recursive: true })

const files = fs.readdirSync(src).filter((f) => /^\d{8}_\d{6}_.+\.ts$/.test(f)).sort()
let written = 0
for (const file of files) {
  const [, date, time, name] = file.match(/^(\d{8})_(\d{6})_(.+)\.ts$/)
  const target = path.join(out, `${date}${time}_${name}.sql`)
  if (fs.existsSync(target)) continue // already exported; never rewrite an applied migration

  const code = fs.readFileSync(path.join(src, file), 'utf8')
  const up = code.slice(code.indexOf('export async function up'), code.indexOf('export async function down'))
  const blocks = [...up.matchAll(/db\.execute\(sql`([\s\S]*?)`\)/g)].map((m) => m[1])
  if (!blocks.length) throw new Error(`${file}: no SQL found in up()`)
  if (blocks.some((b) => b.includes('${'))) throw new Error(`${file}: contains dynamic SQL; convert it by hand`)

  fs.writeFileSync(target, `-- Generated from src/migrations/${file} by scripts/export-netlify-migrations.mjs\n${blocks.join('\n').trim()}\n`)
  console.log(`wrote ${path.relative(process.cwd(), target)}`)
  written++
}
if (!written) console.log('Netlify migrations are up to date.')
