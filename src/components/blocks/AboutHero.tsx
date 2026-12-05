import React from 'react'
import { Pill, SmartLink, ArrowUpRight } from '../ui'
import type { BlockOf } from './types'

/** "*word*" in the heading becomes an orange highlight. */
function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i, arr) => (
        <React.Fragment key={i}>
          {line.split(/(\*[^*]+\*)/g).map((part, k) =>
            part.startsWith('*') && part.endsWith('*') ? <em key={k}>{part.slice(1, -1)}</em> : <React.Fragment key={k}>{part}</React.Fragment>,
          )}
          {i < arr.length - 1 && <br />}
        </React.Fragment>
      ))}
    </>
  )
}

export function AboutHero({ block }: { block: BlockOf<'aboutHero'> }) {
  return (
    <section className="ab-hero dots">
      <div className="ab-glow" aria-hidden="true" />
      <div className="wrap ab-hero-grid">
        <div className="ab-hero-copy">
          <span data-reveal style={{ display: 'inline-block' }}><Pill text={block.pill} /></span>
          <h1 data-reveal style={{ ['--d' as string]: '.08s' }}><Accent text={block.heading} /></h1>
          {block.text && <p className="ab-sub" data-reveal style={{ ['--d' as string]: '.16s' }}>{block.text}</p>}
          <div className="ab-btns" data-reveal style={{ ['--d' as string]: '.24s' }}>
            {block.primaryButton?.label && <SmartLink href={block.primaryButton.url} className="btn btn-o">{block.primaryButton.label}<ArrowUpRight /></SmartLink>}
            {block.secondaryButton?.label && <SmartLink href={block.secondaryButton.url} className="btn btn-k">{block.secondaryButton.label}</SmartLink>}
          </div>
          {!!block.badges?.length && (
            <ul className="ab-badges" data-reveal style={{ ['--d' as string]: '.32s' }}>
              {block.badges.map((b, i) => <li key={i}><i />{b.text}</li>)}
            </ul>
          )}
        </div>
        <div className="ab-orbit" aria-hidden="true" data-reveal style={{ ['--d' as string]: '.2s' }}>
          <span className="orb r1"><b /></span>
          <span className="orb r2"><b /></span>
          <span className="orb r3"><b /></span>
          <span className="core" />
        </div>
      </div>
    </section>
  )
}
