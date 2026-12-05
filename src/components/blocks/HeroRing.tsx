import { getPayloadClient } from '@/lib/payload'
import type { Service } from '@/payload-types'
import { HeroRingView } from './HeroRingView'
import type { BlockOf } from './types'

/** Loads the services for the ring (the ones picked in the block, or all of them in order). */
export async function HeroRing({ block }: { block: BlockOf<'heroRing'> }) {
  let services = (block.services || []).filter((s): s is Service => typeof s === 'object')
  if (!services.length) {
    const payload = await getPayloadClient()
    services = (await payload.find({ collection: 'services', sort: 'order', limit: 16, depth: 1 })).docs
  }
  return <HeroRingView block={block} services={services} />
}
