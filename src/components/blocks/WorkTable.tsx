import { getPayloadClient, mediaUrl } from '@/lib/payload'
import type { Project } from '@/payload-types'
import { Lines, Pill, SmartLink } from '../ui'
import type { BlockOf } from './types'
import { WorkPeek } from './WorkPeek'

export async function WorkTable({ block }: { block: BlockOf<'workTable'> }) {
  let list = (block.projects || []).filter((p): p is Project => typeof p === 'object')
  if (!list.length) {
    const payload = await getPayloadClient()
    list = (await payload.find({ collection: 'projects', where: { featured: { equals: true } }, sort: 'order', limit: 20, depth: 1 })).docs
  }
  return (
    <section className="work dots" id="work">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
        </div>
        <div className="table">
          <div className="t-head"><span>Project</span><span>Practice</span><span>Built with</span><span /></div>
          {list.map((p) => (
            <SmartLink key={p.id} className="t-row" data-reveal data-img={mediaUrl(p.image, 'thumb')} href={`/projects/${p.slug}`}>
              <b>{p.title}</b>
              <span className="c2">{p.practice}</span>
              <span className="c3">{p.stack}</span>
              <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" /></svg>
            </SmartLink>
          ))}
        </div>
        {block.viewAll?.label && (
          <p className="svc-foot"><SmartLink href={block.viewAll.url}>{block.viewAll.label}</SmartLink></p>
        )}
      </div>
      <WorkPeek />
    </section>
  )
}
