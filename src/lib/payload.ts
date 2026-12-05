import { getPayload } from 'payload'
import { cache } from 'react'
import config from '@payload-config'
import type { Media, SiteSetting } from '@/payload-types'

export const getPayloadClient = cache(async () => getPayload({ config }))

export const getSettings = cache(async (): Promise<SiteSetting> => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1 })
})

type MaybeMedia = number | Media | null | undefined

/** URL for an uploaded image, optionally a resized version. */
export function mediaUrl(m: MaybeMedia, size?: 'thumb' | 'card' | 'large'): string {
  if (!m || typeof m === 'number') return ''
  if (size && m.sizes?.[size]?.url) return m.sizes[size]!.url as string
  return m.url || ''
}

export function mediaAlt(m: MaybeMedia): string {
  if (!m || typeof m === 'number') return ''
  return m.alt || ''
}
