import { getSettings } from '@/lib/payload'
import { Lines, Pill, SmartLink } from '../ui'
import type { BlockOf } from './types'

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

export async function ContactInfo({ block }: { block: BlockOf<'contactInfo'> }) {
  const s = await getSettings()
  const book = block.bookingLink ? (/^https?:\/\//.test(block.bookingLink) ? block.bookingLink : `https://cal.com/${block.bookingLink.replace(/^\//, '')}`) : ''
  return (
    <section className="contact-sec" id="contact">
      <div className="wrap contact-grid">
        <div data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
          {block.text && <p className="lead">{block.text}</p>}
          <div className="contact-actions">
            {book && (
              <SmartLink href={book} className="contact-cta">
                <span>Book a free call</span>
                <span className="contact-cta-ico" aria-hidden="true"><ArrowRight /></span>
              </SmartLink>
            )}
            {s.email && <SmartLink href={`mailto:${s.email}`} className="btn btn-k">{s.email}</SmartLink>}
          </div>
        </div>
        <div className="contact-card" data-reveal style={{ ['--d' as string]: '.1s' }}>
          {!!block.addresses?.length && (
            <div><h4>Locations</h4>{block.addresses.map((a, i) => <p key={i}><b>{a.text}</b>{a.note && <em>{a.note}</em>}</p>)}</div>
          )}
          {s.phone && <div><h4>Phone</h4><p><SmartLink href={`tel:${s.phone.replace(/\s/g, '')}`}>{s.phone}</SmartLink>{block.phoneNote && <em>{block.phoneNote}</em>}</p></div>}
          {!!block.people?.length && (
            <div>
              <h4>Talk to us directly</h4>
              {block.people.map((p, i) => (
                <p key={i}><SmartLink href={`mailto:${p.email}`}>{p.email}</SmartLink>{(p.name || p.role) && <em>{[p.name, p.role].filter(Boolean).join(' · ')}</em>}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
