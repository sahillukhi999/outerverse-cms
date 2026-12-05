import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export function StatsStrip({ block }: { block: BlockOf<'statsStrip'> }) {
  return (
    <section className="stats-strip">
      <div className="wrap">
        {(block.pill || block.heading) && (
          <div className="center" data-reveal>
            <Pill text={block.pill} />
            {block.heading && <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>}
          </div>
        )}
        <div className="stats-row">
          {(block.items || []).map((s, i) => (
            <div key={i} className="sstat" data-reveal style={{ ['--d' as string]: `${i * 0.1}s` }}>
              <b>{s.value}</b>
              <strong>{s.label}</strong>
              {s.description && <span>{s.description}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
