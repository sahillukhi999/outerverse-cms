/** Starting Payload against an empty SQLite file creates all the CMS tables in it. Used by db:backup. */
import { getPayload } from 'payload'
import config from '@payload-config'

await getPayload({ config })
process.exit(0)
