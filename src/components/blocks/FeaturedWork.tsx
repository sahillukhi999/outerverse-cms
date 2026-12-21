import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'
import type { Project } from '@/payload-types'
import { FeaturedWorkShowcase, type ShowcaseProject } from './FeaturedWorkShowcase'
import type { BlockOf } from './types'

export async function FeaturedWork({ block }: { block: BlockOf<'featuredWork'> }) {
  let list = (block.projects || []).filter((p): p is Project => typeof p === 'object')
  if (!list.length) {
    const payload = await getPayloadClient()
    list = (await payload.find({ collection: 'projects', where: { featured: { equals: true } }, sort: 'order', limit: 3, depth: 1 })).docs
  }

  const projects: ShowcaseProject[] = list.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    practice: p.practice,
    status: p.status,
    summary: p.summary,
    imageUrl: mediaUrl(p.image, 'large') || undefined,
    imageAlt: mediaAlt(p.image) || p.title,
  }))

  return (
    <FeaturedWorkShowcase
      pill={block.pill}
      heading={block.heading}
      projects={projects}
      viewAll={block.viewAll}
    />
  )
}
