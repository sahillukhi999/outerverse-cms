import type { Where } from 'payload'
import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'
import { WORK_TYPES, workType } from '@/lib/workType'
import { WorkByType, type WorkGroup } from './WorkByType'
import type { BlockOf } from './types'

/** Work page: every project, separated by type. */
export async function ProjectsGrid({ block }: { block: BlockOf<'projectsGrid'> }) {
  const payload = await getPayloadClient()
  const where: Where | undefined = block.practice ? { practice: { equals: block.practice } } : undefined
  const { docs } = await payload.find({ collection: 'projects', where, sort: 'order', limit: 200, depth: 1 })

  const groups: WorkGroup[] = WORK_TYPES.map((t) => ({
    ...t,
    items: docs
      .filter((p) => workType(p) === t.id)
      .map((p) => {
        // "CartonLux – Packaging Manufacturing Website" reads better as a name with a line under it.
        const [title, ...rest] = p.title.split(' – ')
        return {
          id: p.id,
          slug: p.slug,
          title,
          line: rest.join(' – ') || (p.practice === t.name ? '' : p.practice) || '',
          practice: p.practice || '',
          status: p.status || '',
          imageUrl: mediaUrl(p.image, 'card') || mediaUrl(p.image),
          imageAlt: mediaAlt(p.image) || p.title,
        }
      }),
  })).filter((g) => g.items.length)

  return <WorkByType groups={groups} />
}
