import { getPayloadClient, mediaUrl } from '@/lib/payload'
import type { Team } from '@/payload-types'
import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export async function Story({ block }: { block: BlockOf<'story'> }) {
  let founders = (block.founders || []).filter((f): f is Team => typeof f === 'object')
  if (!founders.length && block.founders?.length) {
    const payload = await getPayloadClient()
    founders = (await payload.find({ collection: 'team', where: { id: { in: block.founders.map((f) => (typeof f === 'number' ? f : f.id)) } }, depth: 1 })).docs
  }
  const tags = block.tags || []
  return (
    <section className="story" id="story">
      <div className="wrap story-grid">
        <div className="story-left" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          {!!founders.length && (
            <div className="founders">
              <div className="faces">
                {founders.slice(0, 3).map((f) => <img key={f.id} src={mediaUrl(f.photo, 'thumb')} alt={f.name} />)}
              </div>
              <p>{founders.slice(0, 2).map((f) => f.name).join(' & ')}<span>Founders, 2023</span></p>
            </div>
          )}
        </div>
        <div className="story-copy">
          {(block.paragraphs || []).map((p, i) => (
            <p key={i} className={i === 0 ? 'first' : undefined} data-reveal style={{ ['--d' as string]: `${i * 0.1}s` }}>{p.text}</p>
          ))}
        </div>
      </div>
      {!!tags.length && (
        <div className="marquee-wrap" data-reveal>
          {block.tagsLabel && <p className="marquee-label">{block.tagsLabel}</p>}
          <div className="marquee" aria-label={block.tagsLabel || 'Areas we work in'}>
            <div className="marquee-track">
              {[...tags, ...tags].map((t, i) => <span key={i} className={`mq mq${i % 4}`} aria-hidden={i >= tags.length}>{t.tag}</span>)}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
