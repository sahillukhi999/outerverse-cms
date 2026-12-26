import { Lines } from '../ui'
import { JourneyArt, JourneyMotion } from './ProcessJourney'
import type { BlockOf } from './types'

/** The process as four climbing panels with one line drawn through all of them. On phones they become a sideways row. */
export function ProcessSteps({ block }: { block: BlockOf<'processSteps'> }) {
  const steps = block.steps || []
  return (
    <section className="pj dots" id="process">
      <div className="wrap">
        <div className="pj-in">
          <div className="pj-stage">
            <div className="pj-head" data-reveal>
              <h2 className="h2"><Lines text={block.heading} /></h2>
              {block.text && <p className="lead">{block.text}</p>}
            </div>
            <ol className="pj-list" style={{ '--cols': Math.min(steps.length, 4) } as React.CSSProperties}>
              {steps.map((s, i) => (
                <li key={i} className="pj-step" data-reveal style={{ '--d': `${i * 0.1}s` } as React.CSSProperties}>
                  <span className="pj-n" aria-hidden="true">{s.number || String(i + 1).padStart(2, '0')}</span>
                  <JourneyArt index={i} />
                  <div className="pj-copy">
                    <h3>{s.title}</h3>
                    {s.description && <p>{s.description}</p>}
                    {!!s.deliverables?.length && (
                      <div className="pj-get">
                        <b>{block.deliverablesLabel || 'You get'}</b>
                        <ul>{s.deliverables.map((d, k) => <li key={k}>{d.text}</li>)}</ul>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <JourneyMotion />
        </div>
      </div>
    </section>
  )
}
