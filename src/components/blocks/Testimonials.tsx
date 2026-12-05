import { getPayloadClient, mediaUrl } from '@/lib/payload'
import type { Testimonial } from '@/payload-types'
import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export async function Testimonials({ block }: { block: BlockOf<'testimonials'> }) {
  let list = (block.items || []).filter((t): t is Testimonial => typeof t === 'object')
  if (!list.length) {
    const payload = await getPayloadClient()
    list = (await payload.find({ collection: 'testimonials', where: { visible: { equals: true } }, sort: 'order', limit: 24, depth: 1 })).docs
  }
  if (!list.length) return null
  return (
    <section className="testi">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          {block.text && <p className="lead">{block.text}</p>}
        </div>
        <div className="testi-grid">
          {list.map((t, i) => (
            <figure key={t.id} className="tcard" data-reveal style={{ ['--d' as string]: `${(i % 2) * 0.1}s` }}>
              {!!t.rating && <div className="stars" role="img" aria-label={`${t.rating} out of 5`}>{'★'.repeat(t.rating)}<i>{'★'.repeat(5 - t.rating)}</i></div>}
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                {t.photo && <img src={mediaUrl(t.photo, 'thumb')} alt="" />}
                <span><b>{t.name}</b>{t.role && <em>{t.role}</em>}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
