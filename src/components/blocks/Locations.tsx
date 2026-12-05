import { Lines, Pill } from '../ui'
import { flags, landmarks } from './LocationArt'
import type { BlockOf } from './types'

const tones = ['peach', 'ink', 'sand', 'orange'] as const

/** Big tiles, one per location: flag, landmark line-art, city, country and a short note. */
export function Locations({ block }: { block: BlockOf<'locations'> }) {
  const items = block.items || []
  if (!items.length) return null
  return (
    <section className="loc">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          {block.text && <p className="lead">{block.text}</p>}
        </div>
        <div className="loc-grid">
          {items.map((it, i) => (
            <article key={it.id || i} className={`loc-tile ${tones[i % tones.length]}`} data-reveal style={{ ['--d' as string]: `${i * 0.1}s` }}>
              <svg className="loc-art" viewBox="0 0 200 160" aria-hidden="true">{landmarks[it.landmark || 'eye']}</svg>
              <svg className="loc-flag" viewBox="0 0 60 60" role="img" aria-label={`${it.country || it.city} flag`}>
                <clipPath id={`lf-${i}`}><circle cx="30" cy="30" r="30" /></clipPath>
                <g clipPath={`url(#lf-${i})`}>{flags[it.flag || 'in']}</g>
              </svg>
              <div className="loc-body">
                <small>{it.landmarkName}</small>
                <h3>{it.city}</h3>
                <p>{[it.region, it.country].filter(Boolean).join(', ')}</p>
                {it.note && <span className="loc-note">{it.note}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
