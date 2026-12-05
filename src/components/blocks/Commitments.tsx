import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

const Shield = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

export function Commitments({ block }: { block: BlockOf<'commitments'> }) {
  return (
    <section className="cm">
      <div className="wrap">
        <div className="cm-card" data-reveal>
          <div className="cm-left">
            <Pill text={block.pill} />
            <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
            {block.text && <p>{block.text}</p>}
          </div>
          <ul className="cm-list">
            {(block.items || []).map((it, i) => (
              <li key={i} data-reveal style={{ ['--d' as string]: `${i * 0.07}s` }}>
                <i><Shield /></i>
                <span>{it.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
