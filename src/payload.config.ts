import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { s3Storage } from '@payloadcms/storage-s3'
import { netlifyBlobsStorage } from './lib/netlifyBlobs'
import { onVercel, payloadSecret, resolvedDbUrl, serverUrl, useNetlifyBlobs } from './lib/env'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Projects } from './collections/Projects'
import { Products } from './collections/Products'
import { Team } from './collections/Team'
import { Services } from './collections/Services'
import { Testimonials } from './collections/Testimonials'
import { Posts } from './collections/Posts'
import { SiteSettings } from './globals/SiteSettings'
import { starterContentEndpoints } from './endpoints/starterContent'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const dbUrl = resolvedDbUrl
const usePostgres = dbUrl.startsWith('postgres')

// Images: on disk locally; in Netlify Blobs on Netlify (no setup needed);
// or in S3-compatible storage (Supabase Storage, AWS S3, R2) when S3_BUCKET is set.
const storagePlugins = [
  // Always registered (switched on only on Netlify) so the database schema is the same everywhere.
  netlifyBlobsStorage(['media'], useNetlifyBlobs),
  ...(process.env.S3_BUCKET
    ? [
        s3Storage({
          collections: { media: true },
          bucket: process.env.S3_BUCKET,
          config: {
            endpoint: process.env.S3_ENDPOINT || undefined,
            region: process.env.S3_REGION || 'auto',
            forcePathStyle: true,
            credentials: {
              accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
              secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
            },
          },
        }),
      ]
    : []),
]

export default buildConfig({
  serverURL: serverUrl,
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · OuterVerse CMS' },
    theme: 'light',
    avatar: 'default',
    components: {
      graphics: {
        Logo: '/components/admin/Logo',
        Icon: '/components/admin/Icon',
      },
      beforeLogin: ['/components/admin/LoginPanel', '/components/admin/LoginIntro'],
      beforeNavLinks: ['/components/admin/NavBrand'],
      afterNavLinks: ['/components/admin/NavExtras'],
      views: {
        dashboard: { Component: '/components/admin/Dashboard' },
      },
    },
    importMap: { baseDir: path.resolve(dirname) },
    livePreview: {
      url: ({ data }) => `${serverUrl}/${data?.slug === 'home' ? '' : (data?.slug ?? '')}`,
      collections: ['pages'],
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 820, height: 1180 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  collections: [Pages, Projects, Products, Team, Services, Testimonials, Posts, Media, Users],
  globals: [SiteSettings],
  endpoints: starterContentEndpoints,
  editor: lexicalEditor(),
  secret: payloadSecret,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: usePostgres
    ? postgresAdapter({
        // On Vercel many copies of the site run at once, each with its own pool, so DATABASE_URL there must be
        // Supabase's transaction pooler (port 6543): the session pooler (5432) refuses the 16th client, which
        // shows up as "This page couldn't load". Idle connections are let go quickly.
        pool: onVercel
          ? { connectionString: dbUrl, max: 5, idleTimeoutMillis: 5000, connectionTimeoutMillis: 10000 }
          : { connectionString: dbUrl, max: 5 },
        // Tables come from the migrations in src/migrations: Vercel runs them before each build (npm run vercel-build);
        // Netlify applies the same SQL from netlify/database/migrations.
        push: false,
        migrationDir: path.resolve(dirname, 'migrations'),
      })
    : sqliteAdapter({ client: { url: dbUrl } }),
  sharp,
  plugins: [...storagePlugins],
})
