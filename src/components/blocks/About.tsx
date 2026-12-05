import { mediaAlt, mediaUrl } from '@/lib/payload'
import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export function About({ block }: { block: BlockOf<'about'> }) {
  return (
    <section className="about dots" id="about">
      <div className="wrap about-grid">
        <div className="about-text">
          <div>
            <Pill text={block.pill} />
            <h2 className="h2" data-reveal><Lines text={block.heading} /></h2>
            {block.text && <p data-reveal style={{ ['--d' as string]: '.15s' }}>{block.text}</p>}
          </div>
          {block.footnote && <small>{block.footnote}</small>}
        </div>
        <div className="about-col">
          <div className="ph" data-tilt="-7"><img src={mediaUrl(block.smallImage, 'card')} alt={mediaAlt(block.smallImage)} /></div>
          {block.statValue && (
            <div className="tile-o" data-reveal style={{ ['--d' as string]: '.2s' }}>
              <b>{block.statValue}{block.statSuffix && <sup>{block.statSuffix}</sup>}</b>
              <span>{block.statLabel}</span>
            </div>
          )}
        </div>
        <div className="ph big" data-tilt="6">
          <img src={mediaUrl(block.bigImage, 'large')} alt={mediaAlt(block.bigImage)} />
          {block.badgeTitle && (
            <div className="glass"><b>{block.badgeTitle}</b><span>{block.badgeText}</span></div>
          )}
        </div>
      </div>
    </section>
  )
}
