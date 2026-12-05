import type { MetadataRoute } from 'next'
import { serverUrl } from '@/lib/env'

export default function robots(): MetadataRoute.Robots {
  const base = (serverUrl || 'https://www.outerversetech.com').replace(/\/$/, '')
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api'] }],
    sitemap: `${base}/sitemap.xml`,
  }
}
