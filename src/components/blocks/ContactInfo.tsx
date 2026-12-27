import { getPayloadClient, getSettings } from '@/lib/payload'
import { ContactTopics } from './ContactTopics'
import type { BlockOf } from './types'

/** Contact page opener: say what you want to build, then book, email or call. */
export async function ContactInfo({ block }: { block: BlockOf<'contactInfo'> }) {
  const s = await getSettings()
  const book = block.bookingLink ? (/^https?:\/\//.test(block.bookingLink) ? block.bookingLink : `https://cal.com/${block.bookingLink.replace(/^\//, '')}`) : ''
  const { docs } = await (await getPayloadClient()).find({ collection: 'services', sort: 'order', limit: 16, depth: 0, select: { name: true } })

  return (
    <section className="contact-sec" id="contact">
      <div className="wrap">
        <ContactTopics heading={block.heading} text={block.text} book={book} bookLabel={block.bookingLabel || 'Book a free call'} prompt={block.topicsPrompt} email={s.email} topics={docs.map((d) => d.name)} />
        <ul className="contact-direct" data-reveal>
          {s.phone && (
            <li>
              <b>Phone</b>
              {block.phoneNote && <span>{block.phoneNote}</span>}
              <a href={`tel:${s.phone.replace(/\s/g, '')}`}>{s.phone}</a>
            </li>
          )}
          {block.people?.map((p) => (
            <li key={p.email}>
              <b>{p.name}</b>
              {p.role && <span>{p.role}</span>}
              <a href={`mailto:${p.email}`}>{p.email}</a>
            </li>
          ))}
          {block.addresses?.map((a, i) => (
            <li key={i}>
              <b>{a.text}</b>
              {a.note && <span>{a.note}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
