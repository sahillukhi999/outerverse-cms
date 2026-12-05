'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { BlockOf } from './types'

/** One interaction, no questionnaire: pick a goal, see the solution, the capabilities, a related project and a CTA. */
export function SolutionFinder({ block }: { block: BlockOf<'solutionFinder'> }) {
  const options = block.options || []
  const [i, setI] = useState(0)
  const o = options[i]
  if (!o) return null
  return (
    <section className="sf">
      <div className="wrap">
        <div className="sf-head" data-reveal>
          {block.pill && <span className="sh-eyebrow">{block.pill}</span>}
          <h2>{block.heading}</h2>
          {block.text && <p>{block.text}</p>}
        </div>
        <div className="sf-grid">
          <div className="sf-opts" role="tablist" aria-label="What are you trying to solve?">
            {options.map((x, k) => (
              <button key={x.id || k} type="button" role="tab" aria-selected={k === i} className={`sf-opt${k === i ? ' on' : ''}`} onClick={() => setI(k)}>
                <span>{String(k + 1).padStart(2, '0')}</span>{x.goal}
              </button>
            ))}
          </div>
          <div className="sf-out" key={i} role="tabpanel">
            <small>Suggested solution</small>
            {o.summary && <p className="sf-sum">{o.summary}</p>}
            <ul className="sf-caps">{(o.capabilities || []).map((c, k) => <li key={k}>{c.text}</li>)}</ul>
            <div className="sf-foot">
              {o.project?.label && (
                <Link className="sf-proj" href={o.project.url || '/projects'}>
                  <small>Related project</small>
                  <b>{o.project.label} →</b>
                </Link>
              )}
              <Link className="btn btn-o" href={o.cta?.url || '/contact'}>{o.cta?.label || 'Discuss this solution'}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
