import { getPayloadClient } from '@/lib/payload'
import type { Where } from 'payload'
import { Lines, Pill } from '../ui'
import { ProjectsExplorer, type PItem } from './ProjectsExplorer'
import type { BlockOf } from './types'

export async function ProjectsGrid({ block }: { block: BlockOf<'projectsGrid'> }) {
  const payload = await getPayloadClient()
  const where: Where | undefined = block.practice ? { practice: { equals: block.practice } } : undefined
  const { docs } = await payload.find({ collection: 'projects', where, sort: 'order', limit: 200, depth: 1 })
  const items: PItem[] = docs.map((p) => ({
    slug: p.slug,
    title: p.title,
    practice: p.practice || '',
    summary: p.summary,
    status: p.status || '',
  }))
  const featured = docs.filter((p) => p.featured).map((p) => p.slug)
  return (
    <section className="pgrid-section">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
        </div>
        <ProjectsExplorer items={items} featured={featured} featuredHeading={block.featuredHeading || 'Featured case studies'} moreHeading={block.moreHeading || 'More projects'} />
      </div>
    </section>
  )
}
