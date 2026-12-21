'use client'

import { useCallback, useState } from 'react'
import type { Media, Team } from '@/payload-types'
import { Lines, Pill } from '../ui'

const img = (m: unknown) =>
  m && typeof m === 'object' ? ((m as Media).sizes?.card?.url || (m as Media).url || '') : ''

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
const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)

/** Editorial leadership index: every leader visible in a cohesive monochrome-to-color gallery with an expansive profile spotlight below. */
export function TeamGrid({
  pill,
  heading,
  text,
  members,
}: {
  pill?: string | null
  heading: string
  text?: string | null
  members: Team[]
}) {
  const [idx, setIdx] = useState(0)

  const count = members.length
  const safeIdx = count ? ((idx % count) + count) % count : 0

  const select = useCallback(
    (next: number) => {
      if (!count) return
      setIdx(((next % count) + count) % count)
    },
    [count],
  )

  if (!count) return null

  const active = members[safeIdx]
  const firstName = active.name.trim().split(/\s+/)[0] || active.name

  return (
    <section
      className="team"
      id="team"
      aria-label="Leadership team"
      onKeyDown={(e) => {
        if (count <= 1) return
        if (e.key === 'ArrowRight') select(safeIdx + 1)
        else if (e.key === 'ArrowLeft') select(safeIdx - 1)
      }}
    >
      <div className="wrap">
        <div className="tm-head" data-reveal>
          <div className="tm-head-left">
            <Pill text={pill} />
            <h2 className="h2">
              <Lines text={heading} />
            </h2>
          </div>
          {text && <p className="tm-lead">{text}</p>}
        </div>

        <div
          className="tm-gallery"
          role="tablist"
          aria-label="Select a team member"
          data-count={count}
          data-reveal
          style={{ ['--d' as string]: '.08s' }}
        >
          {members.map((m, i) => {
            const isActive = i === safeIdx
            return (
              <button
                key={`${m.id}-${i}`}
                type="button"
                role="tab"
                id={`tm-tab-${m.id}`}
                aria-selected={isActive}
                aria-controls="tm-spotlight"
                className={`tm-item${isActive ? ' on' : ''}`}
                onClick={() => select(i)}
                onMouseEnter={() => {
                  if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
                    select(i)
                  }
                }}
              >
                <span className="tm-bar" aria-hidden="true" />
                <span className="tm-photo">
                  <img src={img(m.photo)} alt={m.name} loading="lazy" />
                </span>
                <span className="tm-cap">
                  <span className="tm-cap-top">
                    <span className="tm-name">{m.name}</span>
                    <span className="tm-no">{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <span className="tm-role">{m.role}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div
          className="tm-detail"
          id="tm-spotlight"
          role="tabpanel"
          aria-labelledby={`tm-tab-${active.id}`}
          key={active.id}
        >
          <div className="tm-detail-id">
            <h3>{active.name}</h3>
            <p className="tm-detail-role">{active.role}</p>
            {active.credentials && <p className="tm-detail-cred">{active.credentials}</p>}

            {(active.email || active.linkedin) && (
              <div className="tm-actions">
                {active.email && (
                  <a href={`mailto:${active.email}`} className="tm-email-btn">
                    <Mail />
                    <span>Email</span>
                  </a>
                )}
                {active.linkedin && (
                  <a
                    href={active.linkedin}
                    className="tm-social-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${active.name} on LinkedIn`}
                  >
                    <LinkedIn />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="tm-detail-copy">
            {active.focus && <p className="tm-focus">{active.focus}</p>}
            {active.bio ? (
              <p className="tm-bio">{active.bio}</p>
            ) : (
              !!active.highlights?.length && (
                <ul className="tm-highlights">
                  {active.highlights.map((h, k) => (
                    <li key={k}>
                      <i aria-hidden="true">
                        <Check />
                      </i>
                      <span>{h.text}</span>
                    </li>
                  ))}
                </ul>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
