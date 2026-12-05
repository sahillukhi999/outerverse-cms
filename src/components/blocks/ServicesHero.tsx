import { SmartLink, ArrowUpRight } from '../ui'
import { HeroGraphic } from './HeroGraphic'
import type { BlockOf } from './types'

/** Dark opening of the Services page: line-by-line heading, two CTAs and an interactive node graphic. */
export function ServicesHero({ block }: { block: BlockOf<'servicesHero'> }) {
  const lines = (block.heading || '').split('\n')
  const nodes = (block.nodes || []).map((n) => n.label)
  return (
    <section className="sh">
      <div className="wrap sh-grid">
        <div className="sh-copy">
          {block.pill && <span className="sh-eyebrow">{block.pill}</span>}
          <h1 className="sh-h1">
            {lines.map((l, i) => (
              <span key={i} className="sh-line"><span style={{ ['--i' as string]: i }}>{l}</span></span>
            ))}
          </h1>
          {block.text && <p className="sh-text">{block.text}</p>}
          <div className="sh-cta">
            {block.primary?.label && <SmartLink href={block.primary.url} className="btn btn-o">{block.primary.label}</SmartLink>}
            {block.secondary?.label && <SmartLink href={block.secondary.url} className="sh-sec">{block.secondary.label}<ArrowUpRight size={12} /></SmartLink>}
          </div>
        </div>
        <HeroGraphic nodes={nodes} centre={block.centre || 'OuterVerse'} />
      </div>
      <a className="sh-scroll" href="#capabilities" aria-label="Scroll to capabilities"><i /></a>
    </section>
  )
}
