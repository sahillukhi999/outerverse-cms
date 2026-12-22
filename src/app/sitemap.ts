import type { MetadataRoute } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { isConfigured, serverUrl } from '@/lib/env'

export const dynamic = 'force-dynamic'

/** Every published page and project, straight from the CMS. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (serverUrl || 'https://www.outerversetech.com').replace(/\/$/, '')
  if (!isConfigured) return [{ url: base }]
  const payload = await getPayloadClient()
  const [pages, projects] = await Promise.all([
    payload.find({ collection: 'pages', limit: 200, depth: 0 }),
    payload.find({ collection: 'projects', limit: 500, depth: 0 }),
  ])
  const at = (d?: string | null) => (d ? new Date(d) : undefined)
  return [
    ...pages.docs.map((p) => ({ url: p.slug === 'home' ? base : `${base}/${p.slug}`, lastModified: at(p.updatedAt), priority: p.slug === 'home' ? 1 : 0.8 })),
    ...projects.docs.map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: at(p.updatedAt), priority: 0.7 })),
  ]
}
