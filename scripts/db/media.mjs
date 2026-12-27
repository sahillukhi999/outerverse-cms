// Image files: upload to, or download from, S3-compatible storage (Supabase Storage).
// The CMS stores each image under its file name, so the bucket key is the file name.
import fs from 'node:fs'
import path from 'node:path'
import { S3Client, PutObjectCommand, ListObjectsV2Command, GetObjectCommand } from '@aws-sdk/client-s3'
import { connect } from './copy.mjs'

export function s3FromEnv(prefix = 'SUPABASE_S3_') {
  const env = (k) => process.env[prefix + k]
  const missing = ['ENDPOINT', 'ACCESS_KEY_ID', 'SECRET_ACCESS_KEY'].filter((k) => !env(k))
  if (missing.length) throw new Error(`Missing in .env: ${missing.map((k) => prefix + k).join(', ')}`)
  return {
    bucket: env('BUCKET') || 'media',
    client: new S3Client({
      endpoint: env('ENDPOINT'),
      region: env('REGION') || 'auto',
      forcePathStyle: true,
      credentials: { accessKeyId: env('ACCESS_KEY_ID'), secretAccessKey: env('SECRET_ACCESS_KEY') },
    }),
  }
}

async function listKeys({ client, bucket }) {
  const keys = new Set()
  let ContinuationToken
  do {
    const r = await client.send(new ListObjectsV2Command({ Bucket: bucket, ContinuationToken }))
    for (const o of r.Contents || []) keys.add(o.Key)
    ContinuationToken = r.IsTruncated ? r.NextContinuationToken : undefined
  } while (ContinuationToken)
  return keys
}

/** Every file name the media table refers to: originals and resized versions. */
async function referencedFiles(dbUrl) {
  const db = await connect(dbUrl)
  try {
    const cols = (await db.columns('media')).map((c) => c.name).filter((c) => c === 'filename' || /^sizes_.+_filename$/.test(c))
    const rows = await db.run(`SELECT ${cols.map((c) => `"${c}"`).join(', ')} FROM "media"`)
    return [...new Set(rows.flatMap((r) => cols.map((c) => r[c])).filter(Boolean))]
  } finally {
    await db.close()
  }
}

const TYPES = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.avif': 'image/avif' }

/**
 * Upload every image the database refers to. Looks in the local media folder first, then on the
 * live site (if siteUrl is given). Files already in the bucket are skipped, so it can be re-run.
 */
export async function uploadMedia({ dbUrl, dir = 'media', siteUrl, s3 = s3FromEnv(), log = console.log }) {
  const wanted = await referencedFiles(dbUrl)
  const have = await listKeys(s3)
  const missing = []
  let uploaded = 0
  for (const name of wanted) {
    if (have.has(name)) continue
    let body = null
    const local = path.join(dir, name)
    if (fs.existsSync(local)) body = fs.readFileSync(local)
    else if (siteUrl) {
      const res = await fetch(`${siteUrl.replace(/\/$/, '')}/api/media/file/${encodeURIComponent(name)}`).catch(() => null)
      if (res?.ok) body = Buffer.from(await res.arrayBuffer())
    }
    if (!body) { missing.push(name); continue }
    await s3.client.send(new PutObjectCommand({ Bucket: s3.bucket, Key: name, Body: body, ContentType: TYPES[path.extname(name).toLowerCase()] || 'application/octet-stream' }))
    uploaded++
  }
  log(`images: ${wanted.length} referenced, ${uploaded} uploaded, ${wanted.length - uploaded - missing.length} already there, ${missing.length} not found`)
  if (missing.length) log(`not found anywhere (re-upload these in the CMS): ${missing.join(', ')}`)
  return { uploaded, missing }
}

/** Download the whole bucket into a folder. */
export async function downloadMedia({ dir, s3 = s3FromEnv(), log = console.log }) {
  fs.mkdirSync(dir, { recursive: true })
  const keys = await listKeys(s3)
  for (const key of keys) {
    const r = await s3.client.send(new GetObjectCommand({ Bucket: s3.bucket, Key: key }))
    fs.writeFileSync(path.join(dir, key), Buffer.from(await r.Body.transformToByteArray()))
  }
  log(`images: ${keys.size} downloaded to ${dir}`)
  return keys.size
}
