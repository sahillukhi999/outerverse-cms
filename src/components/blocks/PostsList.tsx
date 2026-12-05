import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'
import { ArrowUpRight, Lines, Pill, SmartLink } from '../ui'
import type { BlockOf } from './types'

export const fmtDate = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : ''

export async function PostsList({ block }: { block: BlockOf<'postsList'> }) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'posts', sort: '-publishedAt', limit: block.limit || 12, depth: 1 })
  return (
    <section className="pgrid-section">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
        </div>
        {!docs.length && <p className="center" style={{ marginTop: 40, color: 'var(--mute)' }}>No articles yet. Check back soon.</p>}
        <div className="pgrid">
          {docs.map((p, i) => (
            <SmartLink key={p.id} href={`/blog/${p.slug}`} className="pcard" data-reveal style={{ ['--d' as string]: `${(i % 3) * 0.1}s` }}>
              {p.image && <div className="pcard-img"><img src={mediaUrl(p.image, 'card')} alt={mediaAlt(p.image)} /></div>}
              <div className="pcard-body">
                <span className="pcard-tag">{[fmtDate(p.publishedAt), p.topic].filter(Boolean).join(' · ')}</span>
                <h3>{p.title}</h3>
                {p.excerpt && <p>{p.excerpt}</p>}
              </div>
              <span className="arrow"><ArrowUpRight /></span>
            </SmartLink>
          ))}
        </div>
      </div>
    </section>
  )
}
