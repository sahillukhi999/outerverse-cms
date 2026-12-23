import type { Metadata } from 'next'
import { isConfigured } from '@/lib/env'
import { getPayloadClient, getSettings, mediaAlt, mediaUrl } from '@/lib/payload'
import { ProductLibrary } from '@/components/ProductLibrary'

/** The product family's name. Change it here and it updates everywhere on the page. */
const FAMILY = 'Autoverse'

export const metadata: Metadata = {
  title: `${FAMILY} products`,
  description: `${FAMILY} by OuterVerse: AutoCall, AutoTalk and AutoLead for AI voice agents, chat automation and CRM.`,
}

export default async function ProductsPage() {
  if (!isConfigured) return null
  const payload = await getPayloadClient()
  const [{ docs }, settings] = await Promise.all([
    payload.find({ collection: 'products', sort: 'order', limit: 12, depth: 1 }),
    getSettings(),
  ])
  return (
    <ProductLibrary
      name={FAMILY}
      intro="One library for your calls, chats and leads."
      maker={settings.siteName}
      items={docs.map((p) => {
        const [summary, ...points] = p.description.split('\n').map((l) => l.trim()).filter(Boolean)
        return {
          id: p.id,
          name: p.name,
          tag: p.tag || '',
          summary: summary || '',
          points,
          link: p.link || '',
          linkLabel: p.linkLabel && p.linkLabel !== 'View product' ? p.linkLabel : `Visit ${p.name}`,
          imageUrl: mediaUrl(p.image, 'large') || mediaUrl(p.image),
          imageAlt: mediaAlt(p.image) || p.name,
        }
      })}
    />
  )
}
