import { slugify } from '@/lib/slug'
import { Lines, Pill } from '../ui'
import { WaysArt } from './WaysArt'
import type { BlockOf } from './types'

const TONES = ['ink', 'orange', 'sand', 'peach', 'charcoal', 'stone'] as const

export function WaysToWork({ block }: { block: BlockOf<'waysToWork'> }) {
  const items = block.items || []
  if (!items.length) return null

  return (
    <section className="ww" id="ways-to-work">
      <div className="wrap ww-layout">
        <div className="ww-head" data-reveal>
          <Pill text={block.pill} />
          <h2 className="ww-h2">
            <Lines text={block.heading} />
          </h2>
          {block.text && <p className="ww-lead">{block.text}</p>}
        </div>

        <div className="ww-grid" data-count={items.length}>
          {items.map((w, i) => (
            <article
              key={`${w.model}-${i}`}
              className={`ww-card t-${TONES[i % TONES.length]}`}
              data-reveal
              style={{ ['--d' as string]: `${(i % 3) * 0.08}s` }}
            >
              <div className="ww-top">
                <h3>{w.model}</h3>
                {w.text && <p>{w.text}</p>}
                {w.best && <small className="ww-best">Best for · {w.best}</small>}
              </div>
              <WaysArt slug={slugify(w.model)} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
