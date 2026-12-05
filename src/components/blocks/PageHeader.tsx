import { mediaAlt, mediaUrl } from '@/lib/payload'
import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export function PageHeader({ block }: { block: BlockOf<'pageHeader'> }) {
  return (
    <section className="page-header dots">
      <div className="wrap">
        <div className="ph-inner" data-reveal>
          <Pill text={block.pill} />
          <h1><Lines text={block.heading} /></h1>
          {block.text && <p>{block.text}</p>}
        </div>
        {block.image && (
          <div className="ph-image" data-tilt="4"><img src={mediaUrl(block.image, 'large')} alt={mediaAlt(block.image)} /></div>
        )}
      </div>
    </section>
  )
}
