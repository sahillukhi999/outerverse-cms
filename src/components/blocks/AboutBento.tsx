import { getPayloadClient, mediaUrl } from '@/lib/payload'
import { Lines, Pill } from '../ui'
import { ServiceIcon } from '../ServiceIcon'
import { CountUp } from './CountUp'
import type { BlockOf } from './types'

/** Home "About" section: copy on the left, a bento of stat tiles on the right, and the tech we use underneath. No stock photos. */
export async function AboutBento({ block }: { block: BlockOf<'aboutBento'> }) {
  const payload = await getPayloadClient()
  const services = (await payload.find({ collection: 'services', sort: 'order', limit: 16, depth: 2 })).docs
  const seen = new Set<string>()
  const logos: { name: string; url: string }[] = []
  for (const s of services) for (const t of s.techs || []) {
    if (seen.has(t.name)) continue
    seen.add(t.name)
    const url = mediaUrl(t.logo, 'thumb')
    if (url) logos.push({ name: t.name, url })
  }
  const [a, b, c, d] = block.items || []
  const tile = (it: typeof a, cls: string, children?: React.ReactNode) =>
    it && (
      <div className={`bt ${cls}`} data-reveal>
        <b><CountUp value={it.value} /></b>
        <span>{it.label}</span>
        {children}
      </div>
    )
  return (
    <section className="about bento-sec" id="about">
      <div className="wrap">
        <div className="bento-grid">
          <div className="bento-copy" data-reveal>
            <Pill text={block.pill} />
            <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
            {block.text && <p>{block.text}</p>}
            {block.footnote && <small>{block.footnote}</small>}
          </div>
          <div className="bento">
            {tile(a, 'bt-a', (
              <div className="bt-bars" aria-hidden="true">{[34, 52, 44, 70, 62, 88, 100].map((h, i) => <i key={i} style={{ height: `${h}%`, ['--d' as string]: `${i * 0.08}s` }} />)}</div>
            ))}
            {tile(b, 'bt-b', (
              <div className="bt-icons" aria-hidden="true">
                {services.slice(0, 8).map((s) => <i key={s.id}><ServiceIcon name={s.icon} size={20} /></i>)}
              </div>
            ))}
            {tile(c, 'bt-c', (
              <div className="bt-offices" aria-hidden="true"><i /><em>Surat</em><i /><em>London</em><i /><em>Jordan</em><i /><em>Dubai</em></div>
            ))}
            {tile(d, 'bt-d')}
          </div>
        </div>
        {!!logos.length && (
          <div className="bento-logos" data-reveal>
            {block.logosLabel && <p>{block.logosLabel}</p>}
            <ul>{logos.slice(0, 14).map((l) => <li key={l.name} title={l.name}><img src={l.url} alt={l.name} loading="lazy" /><span>{l.name}</span></li>)}</ul>
          </div>
        )}
      </div>
    </section>
  )
}
