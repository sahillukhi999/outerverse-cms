import type { SiteSetting } from '@/payload-types'
import { getPayloadClient, mediaUrl } from '@/lib/payload'
import { Lines, SmartLink } from './ui'
import { Ribbon } from './Ribbon'
import { flags, landmarks } from './blocks/LocationArt'

export async function Footer({ s }: { s: SiteSetting }) {
  const payload = await getPayloadClient()
  const services = (await payload.find({ collection: 'services', sort: 'order', limit: 16, depth: 0 })).docs.map((x) => ({ name: x.name, icon: x.icon, color: x.color }))
  const btnLabel = s.footerButtonLabel || s.email
  const btnUrl = s.footerButtonUrl || (s.email ? `mailto:${s.email}` : '#')
  const ribbon = (s.ribbonImages || []).map((m) => mediaUrl(m, 'thumb')).filter(Boolean)
  return (
    <>
      {!!s.socials?.length && (
        <div className="socials" style={{ gridTemplateColumns: `repeat(${Math.min(s.socials.length, 4)},1fr)` }}>
          {s.socials.map((l, i) => <SmartLink key={i} href={l.url}>{l.label} <span>↗</span></SmartLink>)}
        </div>
      )}
      <footer id="contact">
        <div className="wrap cta">
          <div>
            <h2><Lines text={s.footerHeading} /></h2>
            {s.footerText && <p>{s.footerText}</p>}
          </div>
          {btnLabel && <SmartLink href={btnUrl} className="btn btn-o">{btnLabel}</SmartLink>}
        </div>
        {(!!services.length || !!ribbon.length) && <Ribbon images={ribbon} services={services} />}
        {!!s.footerLocations?.length && (
          <div className="wrap fl">
            {s.footerLocations.map((l, i) => (
              <div key={l.id || i} className="fl-tile">
                <svg className="fl-flag" viewBox="0 0 60 60" role="img" aria-label={`${l.country || l.city} flag`}>
                  <clipPath id={`ff-${i}`}><circle cx="30" cy="30" r="30" /></clipPath>
                  <g clipPath={`url(#ff-${i})`}>{flags[l.flag || 'in']}</g>
                </svg>
                <b>{l.city}</b>
                {l.country && <span>{l.country}</span>}
              </div>
            ))}
          </div>
        )}
        {s.bigText && <div className="wrap big-mark">{s.bigText}</div>}
        <div className="wrap foot-bar">
          <span>{s.copyright}</span>
          <nav aria-label="Footer">
            {(s.footerLinks || []).map((l, i) => <SmartLink key={i} href={l.url}>{l.label}</SmartLink>)}
          </nav>
          <span>{s.footerLocations?.length ? '' : s.location}</span>
        </div>
      </footer>
    </>
  )
}
