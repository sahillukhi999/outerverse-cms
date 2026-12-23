import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'
import type { Product } from '@/payload-types'
import { ArrowUpRight, Lines, Pill, SmartLink } from '../ui'
import type { BlockOf } from './types'

export async function Products({ block }: { block: BlockOf<'products'> }) {
  let list = (block.products || []).filter((p): p is Product => typeof p === 'object')
  if (!list.length) {
    const payload = await getPayloadClient()
    list = (await payload.find({ collection: 'products', sort: 'order', limit: 12, depth: 1 })).docs
  }
  return (
    <section className="products dots" id="products">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
        </div>
        <div className="prod-grid">
          {list.map((p, i) => (
            <article className="prod" key={p.id} data-reveal style={{ ['--d' as string]: `${i * 0.12}s` }}>
              {p.tag && <span className={`pill tag${p.tagStyle === 'dark' ? ' dark' : ''}`}>{p.tag}</span>}
              <div className="img"><img src={mediaUrl(p.image, 'card')} alt={mediaAlt(p.image)} /></div>
              <h3>{p.name}</h3>
              <p>{p.description.split('\n')[0]}</p>
              {p.link && (
                <SmartLink className="more" href={p.link}>
                  {p.linkLabel || 'View product'} <span className="arrow"><ArrowUpRight /></span>
                </SmartLink>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
