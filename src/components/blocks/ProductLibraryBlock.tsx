import { getPayloadClient, getSettings, mediaAlt, mediaUrl } from '@/lib/payload'
import type { Product } from '@/payload-types'
import { ProductLibrary } from '../ProductLibrary'
import type { BlockOf } from './types'

/** The Products page. Family name and intro come from this block; each file from Content → Products. */
export async function ProductLibraryBlock({ block }: { block: BlockOf<'productLibrary'> }) {
  const chosen = (block.products || []).filter((p): p is Product => typeof p === 'object')
  // No products picked in the block: show every product, in their set order.
  const [settings, list] = await Promise.all([
    getSettings(),
    chosen.length
      ? chosen
      : getPayloadClient().then((payload) => payload.find({ collection: 'products', sort: 'order', limit: 12, depth: 1 })).then((r) => r.docs),
  ])
  return (
    <ProductLibrary
      name={block.name}
      intro={block.intro || ''}
      maker={settings.siteName}
      items={list.map((p) => {
        // First line of the description is the summary; any further lines become bullet points.
        const [summary, ...points] = p.description.split('\n').map((l) => l.trim()).filter(Boolean)
        return {
          id: p.id,
          name: p.name,
          tag: p.tag || '',
          summary: summary || '',
          points,
          link: p.link || '',
          // "View product" is the collection's default label; this page reads better as "Visit AutoCall".
          linkLabel: p.linkLabel && p.linkLabel !== 'View product' ? p.linkLabel : `Visit ${p.name}`,
          imageUrl: mediaUrl(p.image, 'large') || mediaUrl(p.image),
          imageAlt: mediaAlt(p.image) || p.name,
        }
      })}
    />
  )
}
