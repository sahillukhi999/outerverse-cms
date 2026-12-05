import { mediaAlt, mediaUrl } from '@/lib/payload'
import { Lines, Pill, SmartLink } from '../ui'
import type { BlockOf } from './types'

export function TextImage({ block }: { block: BlockOf<'textImage'> }) {
  return (
    <section className="text-image">
      <div className={`wrap ti-grid${block.imageSide === 'left' ? ' ti-left' : ''}`}>
        <div className="ti-text" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2"><Lines text={block.heading} /></h2>
          {block.text && <p>{block.text}</p>}
          {block.button?.label && <SmartLink href={block.button.url} className="btn btn-k">{block.button.label}</SmartLink>}
        </div>
        <div className="ti-img" data-tilt={block.imageSide === 'left' ? '-5' : '5'}>
          <img src={mediaUrl(block.image, 'large')} alt={mediaAlt(block.image)} />
        </div>
      </div>
    </section>
  )
}
