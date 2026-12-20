'use client'

import { useCallback, useState } from 'react'
import type { Media, Team } from '@/payload-types'
import { Lines, Pill } from '../ui'

const img = (m: unknown) =>
  m && typeof m === 'object' ? ((m as Media).sizes?.card?.url || (m as Media).url || '') : ''

const ChevronLeft = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12.5 4.5L7 10l5.5 5.5" />
  </svg>
)
const ChevronRight = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7.5 4.5L13 10l-5.5 5.5" />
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

function splitName(name: string): [string, string] {
  const parts = name.trim().split(/\s+/)
  if (parts.length <= 1) return [name.trim(), '']
  return [parts[0], parts.slice(1).join(' ')]
}

/** Editorial team showcase: centered portrait overlapping oversized black member name, straddling theme-orange controls, and clean bio below. */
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
  const [dir, setDir] = useState<1 | -1>(1)

  const count = members.length
  const safeIdx = count ? ((idx % count) + count) % count : 0

  const go = useCallback(
    (next: number, nextDir: 1 | -1) => {
      if (count <= 1) return
      setDir(nextDir)
      setIdx(((next % count) + count) % count)
    },
    [count],
  )

  const prev = useCallback(() => go(safeIdx - 1, -1), [go, safeIdx])
  const next = useCallback(() => go(safeIdx + 1, 1), [go, safeIdx])

  if (!count) return null

  const member = members[safeIdx]
  const [leftWord, rightWord] = splitName(member.name)
  const hasMultiple = count > 1
  const firstName = leftWord || member.name

  return (
    <section
      className="team"
      id="team"
      aria-roledescription={hasMultiple ? 'carousel' : undefined}
      aria-label="Team members"
      onKeyDown={(e) => {
        if (!hasMultiple) return
        if (e.key === 'ArrowLeft') prev()
        else if (e.key === 'ArrowRight') next()
      }}
    >
      <div className="wrap">
        <div className="center" data-reveal>
          <Pill text={pill} />
          <h2 className="h2" style={{ marginTop: 16 }}>
            <Lines text={heading} />
          </h2>
          {text && <p className="lead">{text}</p>}
        </div>

        <div className="tm-stage" data-dir={dir} data-reveal style={{ ['--d' as string]: '.1s' }}>
          <div className="tm-wordmark" aria-hidden="true">
            <div className={`tm-wordmark-inner${rightWord ? '' : ' is-single'}`} key={member.id}>
              <span className="tm-w-left">{leftWord}</span>
              {rightWord && <span className="tm-w-right">{rightWord}</span>}
            </div>
          </div>

          <div className="tm-frame">
            <div className="tm-portrait" key={member.id}>
              <img src={img(member.photo)} alt={member.name} />
            </div>

            {hasMultiple && (
              <>
                <button
                  type="button"
                  className="tm-arrow prev"
                  onClick={prev}
                  aria-label="Previous team member"
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  className="tm-arrow next"
                  onClick={next}
                  aria-label="Next team member"
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="tm-meta" key={member.id} data-dir={dir} aria-live="polite">
          <p className="tm-attr">{member.role}</p>
          {member.credentials && <p className="tm-cred">{member.credentials}</p>}

          {member.focus && <p className="tm-focus">{member.focus}</p>}
          {member.bio ? (
            <p className="tm-bio">{member.bio}</p>
          ) : (
            !!member.highlights?.length && (
              <p className="tm-bio">{member.highlights.map((h) => h.text).join(' ')}</p>
            )
          )}

          {(member.email || member.linkedin) && (
            <div className="tm-actions">
              {member.email && (
                <a href={`mailto:${member.email}`} className="tm-link">
                  <Mail />
                  <span>Email</span>
                </a>
              )}
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  className="tm-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                >
                  <LinkedIn />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
