import { Lines, SmartLink } from '../ui'
import type { BlockOf } from './types'

export function CTA({ block }: { block: BlockOf<'cta'> }) {
  return (
    <section className="cta-block">
      <div className="wrap">
        <div className="cta-card" data-reveal>
          <div>
            <h2><Lines text={block.heading} /></h2>
            {block.text && <p>{block.text}</p>}
          </div>
          {block.button?.label && <SmartLink href={block.button.url} className="btn btn-k">{block.button.label}</SmartLink>}
        </div>
      </div>
    </section>
  )
}
