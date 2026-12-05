import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)

export function ProcessSteps({ block }: { block: BlockOf<'processSteps'> }) {
  const steps = block.steps || []
  return (
    <section className="psteps dots" id="process">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          {block.text && <p className="lead">{block.text}</p>}
        </div>
        <ol className="psteps-list" style={{ ['--cols' as string]: Math.min(steps.length, 4) }}>
          {steps.map((s, i) => (
            <li key={i} className="pstep" data-reveal style={{ ['--d' as string]: `${i * 0.1}s` }}>
              <div className="pstep-top">
                <span className="pstep-n">{s.number || String(i + 1).padStart(2, '0')}</span>
                <span className="pstep-line" aria-hidden="true" />
              </div>
              <h3>{s.title}</h3>
              {s.description && <p>{s.description}</p>}
              {!!s.deliverables?.length && (
                <div className="pstep-get">
                  <small>{block.deliverablesLabel || 'You get'}</small>
                  <ul>{s.deliverables.map((d, k) => <li key={k}><i><Check /></i><span>{d.text}</span></li>)}</ul>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
