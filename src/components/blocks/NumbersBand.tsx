import { Lines, Pill } from '../ui'
import { CountUp } from './CountUp'
import type { BlockOf } from './types'

export function NumbersBand({ block }: { block: BlockOf<'numbersBand'> }) {
  return (
    <section className="nb">
      <div className="wrap">
        <div className="nb-card" data-reveal>
          <div className="nb-glow" aria-hidden="true" />
          {(block.pill || block.heading) && (
            <div className="nb-head">
              <Pill text={block.pill} />
              {block.heading && <h2 className="h2"><Lines text={block.heading} /></h2>}
            </div>
          )}
          <div className="nb-grid" data-n={(block.items || []).length}>
            {(block.items || []).map((s, i) => (
              <div key={i} className="nb-item">
                <b><CountUp value={s.value} /></b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          {!!block.footTags?.length && (
            <div className="nb-foot">
              {block.footLabel && <p>{block.footLabel}</p>}
              <ul>{block.footTags.map((t, i) => <li key={i}>{t.tag}</li>)}</ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
