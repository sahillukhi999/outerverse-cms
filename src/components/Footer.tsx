import type { SiteSetting } from '@/payload-types'
import { getPayloadClient, mediaUrl } from '@/lib/payload'
import { Lines, SmartLink } from './ui'
import { Ribbon } from './Ribbon'
import { flags } from './blocks/LocationArt'

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

function splitHeading(text: string): { lead: string; main: string } | null {
  const clean = text.trim()
  if (!clean) return null
  const nl = clean.indexOf('\n')
  if (nl >= 0) {
    return { lead: clean.slice(0, nl).trim(), main: clean.slice(nl + 1).trim() }
  }
  const m = /^([^.?!]+[.?!])\s+(.+)$/.exec(clean)
  if (m) return { lead: m[1].trim(), main: m[2].trim() }
  return null
}

export async function Footer({ s }: { s: SiteSetting }) {
  const payload = await getPayloadClient()
  const services = (await payload.find({ collection: 'services', sort: 'order', limit: 16, depth: 0 })).docs.map((x) => ({
    name: x.name,
    icon: x.icon,
    color: x.color,
  }))
  const customLabel = s.footerButtonLabel?.trim()
  const ctaLabel = !customLabel || customLabel === s.email || customLabel.includes('@') ? 'Start a project' : customLabel
  const ctaUrl =
    s.footerButtonUrl && !s.footerButtonUrl.startsWith('mailto:')
      ? s.footerButtonUrl
      : s.headerButtonUrl || '/contact'
  const ribbon = (s.ribbonImages || []).map((m) => mediaUrl(m, 'thumb')).filter(Boolean)
  const parts = s.footerHeading ? splitHeading(s.footerHeading) : null

  return (
    <>
      {!!s.socials?.length && (
        <div className="socials" style={{ gridTemplateColumns: `repeat(${Math.min(s.socials.length, 4)},1fr)` }}>
          {s.socials.map((l, i) => (
            <SmartLink key={i} href={l.url}>
              {l.label} <span>↗</span>
            </SmartLink>
          ))}
        </div>
      )}
      <footer id="contact">
        <div className="wrap cta">
          {s.footerHeading && (
            <h2>
              {parts ? (
                <>
                  <span className="cta-lead">{parts.lead}</span>
                  <span className="cta-main">
                    <Lines text={parts.main} />
                  </span>
                </>
              ) : (
                <Lines text={s.footerHeading} />
              )}
            </h2>
          )}
          {s.footerText && <p className="cta-sub">{s.footerText}</p>}
          {(ctaLabel || s.email) && (
            <div className="cta-actions">
              {ctaLabel && (
                <SmartLink href={ctaUrl} className="cta-btn">
                  <span>{ctaLabel}</span>
                  <span className="cta-ico" aria-hidden="true">
                    <ArrowRight />
                  </span>
                </SmartLink>
              )}
              {s.email && (
                <a href={`mailto:${s.email}`} className="cta-mail">
                  {s.email}
                </a>
              )}
            </div>
          )}
        </div>
        {(!!services.length || !!ribbon.length) && <Ribbon images={ribbon} services={services} />}
        {!!s.footerLocations?.length && (
          <div className="wrap fl">
            {s.footerLocations.map((l, i) => (
              <div key={l.id || i} className="fl-tile">
                <svg className="fl-flag" viewBox="0 0 60 60" role="img" aria-label={`${l.country || l.city} flag`}>
                  <clipPath id={`ff-${i}`}>
                    <circle cx="30" cy="30" r="30" />
                  </clipPath>
                  <g clipPath={`url(#ff-${i})`}>{flags[l.flag || 'in']}</g>
                </svg>
                <b>{l.city}</b>
                {l.country && <span>{l.country}</span>}
              </div>
            ))}
          </div>
        )}
        <div className="wrap foot-bar">
          <span>{s.copyright}</span>
          <nav aria-label="Footer">
            {(s.footerLinks || []).map((l, i) => (
              <SmartLink key={i} href={l.url}>
                {l.label}
              </SmartLink>
            ))}
          </nav>
          {!s.footerLocations?.length && s.location && <span>{s.location}</span>}
        </div>
        {s.bigText && <div className="wrap big-mark">{s.bigText}</div>}
      </footer>
    </>
  )
}
