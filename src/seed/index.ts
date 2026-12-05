/**
 * Imports the site content into the CMS from the command line:  npm run seed
 * Source: the old OuterVerse Supabase project + its bundled copy (see src/seed/starter.ts).
 * Safe to re-run: it only creates what's missing.
 *
 * Optional: SEED_ADMIN_EMAIL + SEED_ADMIN_PASSWORD create the first admin user.
 * Optional: LEGACY_SUPABASE_URL / LEGACY_SUPABASE_ANON_KEY point at a different source project.
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { importLegacy } from './starter'

const payload = await getPayload({ config })
const log = (m: string) => payload.logger.info(`seed: ${m}`)

if (process.env.SEED_ADMIN_EMAIL && process.env.SEED_ADMIN_PASSWORD && (await payload.count({ collection: 'users' })).totalDocs === 0) {
  await payload.create({ collection: 'users', data: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD, name: 'Admin' } })
  log(`created admin user ${process.env.SEED_ADMIN_EMAIL}`)
}

const res = await importLegacy(payload, { log })
log(res.message)
process.exit(res.done ? 0 : 1)
