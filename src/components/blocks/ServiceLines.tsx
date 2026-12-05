import { ArrowUpRight, Lines, Pill, SmartLink } from '../ui'
import type { BlockOf } from './types'

export function ServiceLines({ block }: { block: BlockOf<'serviceLines'> }) {
  return (
    <section className="sl" id="what-we-do">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          {block.text && <p className="lead">{block.text}</p>}
        </div>
        <div className="sl-grid">
          {(block.items || []).map((s, i) => (
            <article key={i} className={`sl-card t-${s.tone || 'c'}`} data-reveal style={{ ['--d' as string]: `${(i % 3) * 0.1}s` }}>
              <span className="sl-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              {s.text && <p>{s.text}</p>}
              {!!s.tags?.length && <ul className="sl-tags">{s.tags.map((t, k) => <li key={k}>{t.tag}</li>)}</ul>}
              {!!s.proof?.length && (
                <div className="sl-proof">
                  <small>See it in action</small>
                  {s.proof.map((p, k) => (p.url ? <SmartLink key={k} href={p.url}>{p.label}<ArrowUpRight size={11} /></SmartLink> : <span key={k}>{p.label}</span>))}
                </div>
              )}
            </article>
          ))}
        </div>
        {block.moreLink?.label && <p className="svc-foot" data-reveal><SmartLink href={block.moreLink.url}>{block.moreLink.label}</SmartLink></p>}
      </div>
    </section>
  )
}
