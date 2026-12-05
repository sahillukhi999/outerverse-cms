import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export function ChipsBand({ block }: { block: BlockOf<'chipsBand'> }) {
  return (
    <section className="chips-band">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          {block.text && <p className="lead">{block.text}</p>}
        </div>
        <ul className="chips-wall">
          {(block.chips || []).map((c, i) => <li key={i} data-reveal style={{ ['--d' as string]: `${(i % 8) * 0.05}s` }}>{c.text}</li>)}
        </ul>
        {block.footText && <p className="chips-foot" data-reveal>{block.footText}</p>}
      </div>
    </section>
  )
}
