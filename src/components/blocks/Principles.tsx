import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export function Principles({ block }: { block: BlockOf<'principles'> }) {
  return (
    <section className="pr" id="principles">
      <div className="wrap">
        <div className="pr-head" data-reveal>
          <div>
            <Pill text={block.pill} />
            <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          </div>
          {block.text && <p>{block.text}</p>}
        </div>
        <div className="pr-list">
          {(block.items || []).map((p, i) => (
            <div key={i} className="pr-row" data-reveal style={{ ['--d' as string]: `${i * 0.06}s` }}>
              <span className="pr-n">{String(i + 1).padStart(2, '0')}</span>
              <div className="pr-main">
                <h3>{p.title}</h3>
                {p.text && <p>{p.text}</p>}
              </div>
              {p.proof && (
                <div className="pr-proof">
                  <small>Where we've done it</small>
                  <span>{p.proof}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
