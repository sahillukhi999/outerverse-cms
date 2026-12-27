// npm run db:move [-- --replace]
// Moves the CMS into Supabase: creates the tables, copies every row, uploads the images, then adds
// anything newer code expects (Products page, legal pages…). Reads from .env:
//   SUPABASE_DATABASE_URL           the new Supabase database (Session pooler connection string)
//   SUPABASE_S3_ENDPOINT / _REGION / _ACCESS_KEY_ID / _SECRET_ACCESS_KEY / _BUCKET   Supabase Storage
//   LIVE_DATABASE_URL  (optional)   copy from the live site's database; otherwise from DATABASE_URL (local)
//   LIVE_SITE_URL      (optional)   fetch images missing locally from the live site
import { copyDatabase, lockDownSupabase } from './copy.mjs'
import { uploadMedia } from './media.mjs'
import { hide, loadEnv, main, payloadWith } from './shared.mjs'

loadEnv()
await main(async () => {
  const to = process.env.SUPABASE_DATABASE_URL
  const from = process.env.LIVE_DATABASE_URL || process.env.DATABASE_URL || 'file:./outerverse.db'
  if (!to) throw new Error('Add SUPABASE_DATABASE_URL to .env first.')
  if (to === from) throw new Error('Source and target are the same database.')
  console.log(`from: ${hide(from)}\nto:   ${hide(to)}\n`)

  console.log('1/4 creating tables on Supabase…')
  payloadWith(to, ['migrate'])
  await lockDownSupabase(to)

  console.log('\n2/4 copying content…')
  await copyDatabase({ from, to, replace: process.argv.includes('--replace') })

  console.log('\n3/4 uploading images…')
  await uploadMedia({ dbUrl: to, siteUrl: process.env.LIVE_SITE_URL })

  console.log('\n4/4 adding pages and settings newer code expects…')
  payloadWith(to, ['run', 'src/seed/sync-run.ts'])

  console.log('\n✓ Supabase has everything. To switch the site over, see the steps in the README ("Database on Supabase").')
})
