import { mediaAlt, mediaUrl } from '@/lib/payload'
import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export function Gallery({ block }: { block: BlockOf<'gallery'> }) {
  return (
    <section className="gallery-section">
      <div className="wrap">
        {(block.pill || block.heading) && (
          <div className="center" data-reveal>
            <Pill text={block.pill} />
            {block.heading && <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>}
          </div>
        )}
        <div className="gallery">
          {(block.images || []).map((m, i) => (
            <figure key={i} data-reveal style={{ ['--d' as string]: `${(i % 3) * 0.1}s` }}>
              <img src={mediaUrl(m, 'card')} alt={mediaAlt(m)} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
