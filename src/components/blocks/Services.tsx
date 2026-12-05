import { mediaUrl } from '@/lib/payload'
import { ArrowUpRight, Lines, Pill, SmartLink } from '../ui'
import type { BlockOf } from './types'

export function Services({ block }: { block: BlockOf<'services'> }) {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
        </div>
        <div className="svc-grid">
          {(block.items || []).map((s, i) => (
            <SmartLink key={i} className="svc" href={s.link} data-reveal style={{ ['--d' as string]: `${i * 0.12}s` }}>
              <h3>{s.title}</h3>
              {s.tagline && <small className="svc-tag">{s.tagline}</small>}
              {s.text && <p>{s.text}</p>}
              {!!s.tags?.length && <ul>{s.tags.map((t, k) => <li key={k}>{t.tag}</li>)}</ul>}
              {s.image && <span className="shot"><img src={mediaUrl(s.image, 'thumb')} alt="" /></span>}
              <span className="arrow"><ArrowUpRight /></span>
            </SmartLink>
          ))}
        </div>
        {(block.footText || block.footLink?.label) && (
          <p className="svc-foot" data-reveal>
            {block.footText}{' '}
            {block.footLink?.label && <SmartLink href={block.footLink.url}>{block.footLink.label}</SmartLink>}
          </p>
        )}
      </div>
    </section>
  )
}
