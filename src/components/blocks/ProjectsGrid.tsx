import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'
import type { Media } from '@/payload-types'
import type { Where } from 'payload'
import { WorkCanvas, type WorkTile } from './WorkCanvas'
import type { BlockOf } from './types'

function aspectOf(m: number | Media | null | undefined): number {
  if (!m || typeof m === 'number' || !m.width || !m.height) return 16 / 10
  return Math.max(0.75, Math.min(2.15, m.width / m.height))
}

export async function ProjectsGrid({ block }: { block: BlockOf<'projectsGrid'> }) {
  const payload = await getPayloadClient()
  const where: Where | undefined = block.practice ? { practice: { equals: block.practice } } : undefined
  const { docs } = await payload.find({ collection: 'projects', where, sort: 'order', limit: 200, depth: 1 })

  const mapped: WorkTile[] = docs.map((p) => {
    const img = mediaUrl(p.image, 'card') || mediaUrl(p.image)
    return {
      id: p.id,
      slug: p.slug,
      title: p.title,
      practice: p.practice || '',
      summary: p.summary,
      status: p.status || '',
      featured: Boolean(p.featured),
      imageUrl: img || undefined,
      imageAlt: mediaAlt(p.image) || p.title,
      aspectRatio: aspectOf(p.image),
    }
  })

  // Place the strongest flagship visuals across the initial center viewport while alternating photos and bespoke plates.
  const photos = mapped.filter((x) => Boolean(x.imageUrl))
  const art = mapped.filter((x) => !x.imageUrl)
  const heroSlugs = ['ai-voice-agent-platform', 'radiographic-weld-inspection']
  const flagshipArt = heroSlugs.map((slug) => art.find((x) => x.slug === slug)).filter((x): x is WorkTile => Boolean(x))
  const restArt = art.filter((x) => !heroSlugs.includes(x.slug))
  const orderedArt = [...flagshipArt, ...restArt]

  const ranked: WorkTile[] = []
  let pi = 0
  let ai = 0
  while (pi < photos.length || ai < orderedArt.length) {
    if (pi < photos.length) ranked.push(photos[pi++])
    if (pi < photos.length) ranked.push(photos[pi++])
    if (ai < orderedArt.length) ranked.push(orderedArt[ai++])
  }

  // Shift so the flagship Voice AI / Jewelry ERP cluster opens right at the center of the 5x7 grid.
  const centerIdx = Math.floor((ranked.length >= 15 ? 5 : 3) / 2) * Math.max(7, Math.ceil(ranked.length / (ranked.length >= 15 ? 5 : 3))) + Math.floor(Math.max(7, Math.ceil(ranked.length / (ranked.length >= 15 ? 5 : 3))) / 2)
  const heroIdx = ranked.findIndex((x) => x.slug === 'ai-voice-agent-platform')
  if (heroIdx >= 0 && ranked.length > 0) {
    const shift = (heroIdx - centerIdx + ranked.length * 4) % ranked.length
    ranked.push(...ranked.splice(0, shift))
  }

  return <WorkCanvas items={ranked} heading={block.heading || 'Selected work'} />
}
