import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export function WaysToWork({ block }: { block: BlockOf<'waysToWork'> }) {
  return (
    <section className="ww" id="ways-to-work">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          {block.text && <p className="lead">{block.text}</p>}
        </div>
        <div className="ww-grid">
          {(block.items || []).map((w, i) => (
            <article key={i} className="ww-card" data-reveal style={{ ['--d' as string]: `${(i % 3) * 0.1}s` }}>
              <span className="ww-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{w.model}</h3>
              {w.text && <p>{w.text}</p>}
              {w.best && <div className="ww-best"><small>Best for</small><span>{w.best}</span></div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
