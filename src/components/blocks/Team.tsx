import { getPayloadClient } from '@/lib/payload'
import type { Team as TeamDoc } from '@/payload-types'
import type { BlockOf } from './types'
import { TeamGrid } from './TeamGrid'

export async function Team({ block }: { block: BlockOf<'team'> }) {
  let list = (block.members || []).filter((p): p is TeamDoc => typeof p === 'object')
  if (!list.length) {
    const payload = await getPayloadClient()
    list = (await payload.find({ collection: 'team', sort: 'order', limit: 30, depth: 1 })).docs
  }
  return <TeamGrid pill={block.pill} heading={block.heading} text={block.text} members={list} />
}
