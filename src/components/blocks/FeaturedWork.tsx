import { getPayloadClient } from '@/lib/payload'
import type { Project } from '@/payload-types'
import { ArrowUpRight, Lines, Pill, SmartLink } from '../ui'
import { ProjectCover } from '../ProjectCover'
import type { BlockOf } from './types'

export async function FeaturedWork({ block }: { block: BlockOf<'featuredWork'> }) {
  let list = (block.projects || []).filter((p): p is Project => typeof p === 'object')
  if (!list.length) {
    const payload = await getPayloadClient()
    list = (await payload.find({ collection: 'projects', where: { featured: { equals: true } }, sort: 'order', limit: 3, depth: 1 })).docs
  }
  return (
    <section className="fw">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
        </div>
        <div className="fw-grid">
          {list.map((p, i) => (
            <SmartLink key={p.id} href={`/projects/${p.slug}`} className="fw-card" data-reveal style={{ ['--d' as string]: `${i * 0.1}s` }}>
              <ProjectCover practice={p.practice} status={p.status} />
              <div className="fw-body">
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <span className="fw-more">Read the case study <ArrowUpRight /></span>
              </div>
            </SmartLink>
          ))}
        </div>
        {block.viewAll?.label && <p className="svc-foot" data-reveal><SmartLink href={block.viewAll.url}>{block.viewAll.label}</SmartLink></p>}
      </div>
    </section>
  )
}
