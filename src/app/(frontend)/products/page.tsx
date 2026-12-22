import type { Metadata } from 'next'
import { isConfigured } from '@/lib/env'
import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'
import { ProductsShowcase } from '@/components/ProductsShowcase'

export const metadata: Metadata = { title: 'Products', description: 'AutoCall, AutoTalk and AutoLead: AI voice agents, chat automation and CRM by OuterVerse.' }

export default async function ProductsPage() {
  if (!isConfigured) return null
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'products', sort: 'order', limit: 12, depth: 1 })
  return (
    <ProductsShowcase
      heading={['Our', 'Products']}
      items={docs.map((p) => ({
        id: p.id,
        name: p.name,
        tag: p.tag || '',
        link: p.link || '',
        imageUrl: mediaUrl(p.image, 'large') || mediaUrl(p.image),
        imageAlt: mediaAlt(p.image) || p.name,
      }))}
    />
  )
}
