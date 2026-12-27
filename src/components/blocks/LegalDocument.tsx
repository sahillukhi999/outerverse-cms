import { getPayloadClient, getSettings } from '@/lib/payload'
import { LegalPage, type LegalStyle } from '../LegalPage'
import type { BlockOf } from './types'

/** A policy page. The wording is this block; "Contact us" is Site settings → Legal; "other policies" are the other published pages with this block. */
export async function LegalDocument({ block, pageSlug }: { block: BlockOf<'legalDocument'>; pageSlug?: string }) {
  const [s, { docs }] = await Promise.all([
    getSettings(),
    (await getPayloadClient()).find({
      collection: 'pages',
      where: { 'layout.blockType': { equals: 'legalDocument' } },
      depth: 0,
      limit: 20,
      sort: 'createdAt',
      select: { slug: true, title: true },
    }),
  ])
  const lc = s.legalContact
  return (
    <LegalPage
      doc={{
        title: block.title,
        style: (block.style || 'plain') as LegalStyle,
        updated: block.updated,
        intro: block.intro,
        sections: (block.sections || []).map((sec) => ({ title: sec.title, text: (sec.paragraphs || []).map((p) => p.text) })),
      }}
      contact={{ name: lc?.name || s.siteName, address: lc?.address, phone: lc?.phone || s.phone, email: lc?.email || s.email }}
      others={docs.filter((d) => d.slug !== pageSlug).map((d) => ({ url: `/${d.slug}`, title: d.title }))}
    />
  )
}
