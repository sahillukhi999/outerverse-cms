// npm run db:backup
// Saves the whole CMS into a dated folder: the database as one SQLite file (the site can run straight
// from it) plus every image. Reads from .env:
//   BACKUP_SOURCE_URL (optional)  database to back up; defaults to DATABASE_URL
//   BACKUP_DIR        (optional)  where to put backups, e.g. a Google Drive folder; defaults to ./backups
//   S3_* or SUPABASE_S3_*         storage to download images from (skipped if neither is set)
import fs from 'node:fs'
import path from 'node:path'
import { copyDatabase } from './copy.mjs'
import { downloadMedia, s3FromEnv } from './media.mjs'
import { hide, loadEnv, main, payloadWith } from './shared.mjs'

loadEnv()
await main(async () => {
  const from = process.env.BACKUP_SOURCE_URL || process.env.DATABASE_URL
  if (!from) throw new Error('Nothing to back up: set DATABASE_URL or BACKUP_SOURCE_URL in .env.')
  const d = new Date(), p = (n) => String(n).padStart(2, '0')
  const stamp = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`
  const dir = path.resolve(process.env.BACKUP_DIR || 'backups', stamp)
  const file = path.join(dir, 'outerverse.db')
  fs.mkdirSync(dir, { recursive: true })
  console.log(`backing up ${hide(from)}\n        to ${dir}\n`)

  // An empty SQLite file with the CMS's tables, made by Payload itself.
  payloadWith(`file:${file.replace(/\\/g, '/')}`, ['run', 'scripts/db/init-schema.ts'])
  await copyDatabase({ from, to: `file:${file.replace(/\\/g, '/')}` })

  const prefix = process.env.S3_ENDPOINT ? 'S3_' : process.env.SUPABASE_S3_ENDPOINT ? 'SUPABASE_S3_' : null
  if (prefix) await downloadMedia({ dir: path.join(dir, 'media'), s3: s3FromEnv(prefix) })
  else console.log('images: no storage settings in .env, skipped')

  fs.writeFileSync(path.join(dir, 'RESTORE.txt'), [
    `OuterVerse CMS backup, ${new Date().toString()}`,
    `Source: ${hide(from)}`,
    '',
    'Run the site from this backup: set DATABASE_URL=file:<path to this outerverse.db> and copy media/ into the project.',
    'Put it back into a database (e.g. a new Supabase project, after `npx payload migrate` there):',
    '  npm run db:copy -- --from file:<path to this outerverse.db> --to <postgres connection string>',
    'Then upload the images with: npm run db:move (or copy media/ into the bucket).',
  ].join('\n'))
  console.log(`\n✓ backup saved in ${dir}`)
})
