import { getSettings } from '@/lib/payload'
import { HeroLine } from './HeroLine'
import type { BlockOf } from './types'

/** Home page hero. The block keeps its original name so content already saved in the CMS carries over. */
export async function HeroRing({ block }: { block: BlockOf<'heroRing'> }) {
  const s = await getSettings()
  return <HeroLine block={block} button={{ label: s.headerButtonLabel, url: s.headerButtonUrl }} />
}
