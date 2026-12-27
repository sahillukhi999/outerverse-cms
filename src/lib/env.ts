import crypto from 'crypto'

/**
 * Works out settings from whatever the host provides, so nothing has to be typed in on Netlify:
 * Netlify Database sets NETLIFY_DB_URL automatically, and Netlify Blobs needs no settings at all.
 */

/** Database: Netlify Database first, then a manually set connection string. */
export const databaseUrl = process.env.NETLIFY_DB_URL || process.env.DATABASE_URL || ''

/** True when running on Netlify (build or functions). */
export const onNetlify = !!(process.env.NETLIFY || process.env.NETLIFY_DB_URL || process.env.NETLIFY_BLOBS_CONTEXT || process.env.SITE_ID)

/** True when running on Vercel (build or functions). */
export const onVercel = !!process.env.VERCEL

/** Locally we fall back to a SQLite file. On a host a database must exist: its disk is read-only. */
export const isConfigured = !!databaseUrl || !(onNetlify || onVercel)

export const resolvedDbUrl = databaseUrl || 'file:./outerverse.db'

/** Store images in Netlify Blobs when on Netlify (unless S3 storage is configured instead). */
export const useNetlifyBlobs = onNetlify && !process.env.S3_BUCKET

/** Secret used to sign admin logins. If none is set, derive one from the database URL (itself secret). */
export const payloadSecret =
  process.env.PAYLOAD_SECRET ||
  (databaseUrl ? crypto.createHash('sha256').update('outerverse:' + databaseUrl).digest('hex') : 'local-dev-secret-change-me')

/** Public site URL: set it, or let Netlify (URL) or Vercel (its production domain) tell us. */
export const serverUrl =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
