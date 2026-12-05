import { getPayloadClient, mediaUrl } from '@/lib/payload'
import type { Team } from '@/payload-types'
import { ArrowUpRight, Lines, Pill, SmartLink } from '../ui'
import type { BlockOf } from './types'

/** Home: a short "who we are" with the leadership as a photo strip (photo, name, title). Full bios live on About. */
export async function AboutShort({ block }: { block: BlockOf<'aboutShort'> }) {
  let people = (block.members || []).filter((m): m is Team => typeof m === 'object')
  if (!people.length) {
    const payload = await getPayloadClient()
    people = (await payload.find({ collection: 'team', sort: 'order', limit: 12, depth: 1 })).docs
  }
  return (
    <section className="ashort" id="about">
      <div className="wrap ashort-grid">
        <div className="ashort-copy" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          {block.text && <p>{block.text}</p>}
          {block.link?.label && <SmartLink href={block.link.url} className="btn btn-k">{block.link.label}<ArrowUpRight /></SmartLink>}
        </div>
        <ul className="ashort-team">
          {people.map((m, i) => (
            <li key={m.id} data-reveal style={{ ['--d' as string]: `${i * 0.1}s` }}>
              <SmartLink href="/about#team">
                <span className="ph"><img src={mediaUrl(m.photo, 'card')} alt={m.name} loading="lazy" /></span>
                <b>{m.name}</b>
                <em>{m.role}</em>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
