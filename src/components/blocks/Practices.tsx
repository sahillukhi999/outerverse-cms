'use client'
import { useState } from 'react'
import { Lines, Pill, SmartLink } from '../ui'
import type { BlockOf } from './types'
import type { Media } from '@/payload-types'

const url = (m: unknown) => (m && typeof m === 'object' ? ((m as Media).sizes?.card?.url || (m as Media).url || '') : '')

export function Practices({ block }: { block: BlockOf<'practices'> }) {
  const items = block.items || []
  const [i, setI] = useState(0)
  const d = items[i]
  if (!d) return null
  return (
    <section className="practices" data-clip>
      <div className="wrap pr-grid">
        <div className="pr-card">
          <div className="stack">
            {d.backImage && <figure className="back"><img src={url(d.backImage)} alt="" /></figure>}
            <figure className="front"><img src={url(d.frontImage)} alt={d.title} /></figure>
          </div>
          {d.link?.label && <SmartLink href={d.link.url}>{d.link.label}</SmartLink>}
        </div>
        <div className="pr-right" data-reveal>
          <Pill text={block.pill} />
          <h2><Lines text={block.heading} /></h2>
          <div className="pr-list" role="tablist" aria-label="Practices">
            {items.map((it, k) => (
              <button key={k} role="tab" aria-selected={k === i} onClick={() => setI(k)}>{it.name}</button>
            ))}
          </div>
          <div className="pr-detail" role="tabpanel" aria-live="polite">
            <h3>{d.title}</h3>
            {d.text && <p>{d.text}</p>}
            {!!d.metrics?.length && (
              <div className="pr-nums">
                {d.metrics.map((m, k) => <div key={k}><b>{m.value}</b><span>{m.label}</span></div>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
