import { getStore } from '@netlify/blobs'
import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
import type { Adapter } from '@payloadcms/plugin-cloud-storage/types'
import { getStorageFilePath } from '@payloadcms/plugin-cloud-storage/utilities'
import type { Plugin } from 'payload'

/**
 * Stores uploaded images in Netlify Blobs: built into every Netlify site, no keys or setup.
 * Files are served through Payload's own route (/api/media/file/<name>), so they stay behind
 * Payload's access rules and get long cache headers.
 */
const STORE = 'media'

// Open the store per call: on Netlify, Blobs credentials are only available inside a request.
// Next.js wraps fetch() with its data cache; Blobs reads must bypass it (a cached miss can stall).
const noStoreFetch: typeof fetch = (input, init) => fetch(input, { ...init, cache: 'no-store' })
const store = () => getStore({ name: STORE, consistency: 'strong', fetch: noStoreFetch })

const netlifyBlobsAdapter: Adapter = ({ collection, prefix = '' }) => ({
  name: 'netlify-blobs',

  handleUpload: async ({ file, storageFilePath }) => {
    const buf = file.buffer
    const body = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer
    await store().set(storageFilePath, body, { metadata: { contentType: file.mimeType } })
  },

  handleDelete: async ({ storageFilePath }) => {
    await store().delete(storageFilePath)
  },

  staticHandler: async (req, { doc, params: { clientUploadContext, filename } }) => {
    try {
      const key = await getStorageFilePath({ clientUploadContext, collection, collectionPrefix: prefix, doc, filename, req })
      const blobs = store()
      // Check existence with a HEAD request first: it answers "not found" without a response body to drain.
      const head = await blobs.getMetadata(key)
      if (!head) return new Response('Not found', { status: 404 })
      const etag = `"${head.etag || key}"`
      if (req.headers.get('if-none-match') === etag) return new Response(null, { status: 304, headers: { ETag: etag } })
      const res = await blobs.getWithMetadata(key, { type: 'arrayBuffer' })
      if (!res) return new Response('Not found', { status: 404 })
      const type = (res.metadata?.contentType as string) || 'application/octet-stream'
      return new Response(res.data, {
        headers: {
          'Content-Type': type,
          'Content-Length': String(res.data.byteLength),
          'Cache-Control': 'public, max-age=31536000, immutable',
          ETag: etag,
        },
      })
    } catch (err) {
      req.payload.logger.error({ err, msg: 'netlify-blobs: could not read file' })
      return new Response('Internal Server Error', { status: 500 })
    }
  },
})

export const netlifyBlobsStorage = (collections: string[], enabled: boolean): Plugin =>
  cloudStoragePlugin({
    enabled,
    // Keep the database schema identical locally and on Netlify.
    alwaysInsertFields: true,
    collections: Object.fromEntries(collections.map((slug) => [slug, { adapter: netlifyBlobsAdapter, disableLocalStorage: true }])),
  })
