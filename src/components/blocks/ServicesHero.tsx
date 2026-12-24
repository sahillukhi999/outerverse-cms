import { ServicesHeroView } from './ServicesHeroView'
import type { BlockOf } from './types'

/** Dark opening of the Services page: big headline on the left, node graphic on the right. */
export function ServicesHero({ block }: { block: BlockOf<'servicesHero'> }) {
  const lines = (block.heading || '').split('\n').map((l) => l.trim()).filter(Boolean)
  // One clear action; the scroll cue already leads down to the capabilities.
  const button = block.secondary?.label ? block.secondary : block.primary
  return (
    <section className="sh">
      <ServicesHeroView
        lead={lines.slice(0, -1).join('\n')}
        ending={lines[lines.length - 1] || ''}
        text={block.text}
        button={{ label: button?.label, url: button?.url }}
        nodes={(block.nodes || []).map((n) => n.label)}
        centre={block.centre || 'OuterVerse'}
      />
      <a className="sh-scroll" href="#capabilities" aria-label="Scroll to capabilities"><i /></a>
    </section>
  )
}
