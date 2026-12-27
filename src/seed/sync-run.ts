/** npm run sync:content — see ./sync.ts. Uses DATABASE_URL (or NETLIFY_DB_URL) like the site does. */
import { getPayload } from 'payload'
import config from '@payload-config'
import { syncSiteStructure } from './sync'

const payload = await getPayload({ config })
await syncSiteStructure(payload, (m) => payload.logger.info(`sync: ${m}`))
payload.logger.info('sync: done')
process.exit(0)
