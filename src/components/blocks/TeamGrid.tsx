import type { Media, Team } from '@/payload-types'
import { Lines, Pill } from '../ui'

const img = (m: unknown) => (m && typeof m === 'object' ? ((m as Media).sizes?.card?.url || (m as Media).url || '') : '')
const tones = ['o', 'k', 'c'] as const

const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)
const Mail = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="4" width="15" height="12" rx="2.5" />
    <path d="M3 5.5l7 5 7-5" />
  </svg>
)
const LinkedIn = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M4.5 7.5h2.6V16H4.5V7.5zM5.8 3.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM9 7.5h2.5v1.2c.4-.8 1.4-1.4 2.7-1.4 2.6 0 3.1 1.7 3.1 3.9V16h-2.6v-4.3c0-1-.02-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V16H9V7.5z" />
  </svg>
)

/** Everyone at once: one portrait card per person, in the theme's orange, black and cream. */
export function TeamGrid({ pill, heading, text, members }: { pill?: string | null; heading: string; text?: string | null; members: Team[] }) {
  return (
    <section className="team" id="team">
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={heading} /></h2>
          {text && <p className="lead">{text}</p>}
        </div>
        <div className="tm-grid" data-count={members.length}>
          {members.map((m, i) => (
            <article key={m.id} className={`tm ${tones[i % 3]}`} data-reveal style={{ ['--d' as string]: `${i * 0.12}s` }}>
              <div className="tm-photo">
                <img src={img(m.photo)} alt={m.name} loading="lazy" />
                <span className="tm-role">{m.role}</span>
                <span className="tm-no">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="tm-body">
                <h3>{m.name}</h3>
                {m.credentials && <p className="tm-cred">{m.credentials}</p>}
                {m.focus && <p className="tm-focus">{m.focus}</p>}
                {m.bio && <p className="tm-bio">{m.bio}</p>}
                {!m.bio && !!m.highlights?.length && (
                  <ul>
                    {m.highlights.map((h, k) => (
                      <li key={k}><i><Check /></i><span>{h.text}</span></li>
                    ))}
                  </ul>
                )}
                {(m.email || m.linkedin) && (
                  <div className="tm-actions">
                    {m.email && <a href={`mailto:${m.email}`} className="tm-btn"><Mail />Email {m.name.split(' ')[0]}</a>}
                    {m.linkedin && <a href={m.linkedin} className="tm-ico" target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}><LinkedIn /></a>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
