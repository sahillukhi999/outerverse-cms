'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Media, Team } from '@/payload-types'
import { Lines } from '../ui'
import { EngravedPortraits } from './EngravedPortraits'

const img = (m: unknown) =>
  m && typeof m === 'object' ? ((m as Media).sizes?.card?.url || (m as Media).url || '') : ''

/** Must match the media query that pins .tm-stage in styles.css. */
const PINNED = '(min-height: 640px) and (prefers-reduced-motion: no-preference)'

/** The team on one stage: scrolling redraws the engraved portrait from one person into the next. */
export function TeamGrid({ heading, text, members }: { heading: string; text?: string | null; members: Team[] }) {
  const [on, setOn] = useState(0)
  const [drawn, setDrawn] = useState(false)
  const track = useRef<HTMLDivElement>(null)
  const count = members.length
  const ready = useCallback(() => setDrawn(true), [])

  useEffect(() => {
    const el = track.current
    if (!el || count < 2) return
    const mq = matchMedia(PINNED)
    const sync = () => {
      if (!mq.matches) return
      const r = el.getBoundingClientRect()
      const range = r.height - innerHeight
      if (range > 0) setOn(Math.min(count - 1, Math.max(0, Math.floor((-r.top / range) * count))))
    }
    sync()
    addEventListener('scroll', sync, { passive: true })
    addEventListener('resize', sync)
    return () => {
      removeEventListener('scroll', sync)
      removeEventListener('resize', sync)
    }
  }, [count])

  if (!count) return null

  const pick = (i: number) => {
    const el = track.current
    if (!el || !matchMedia(PINNED).matches) return setOn(i)
    const r = el.getBoundingClientRect()
    scrollTo({ top: scrollY + r.top + ((r.height - innerHeight) * (i + 0.5)) / count, behavior: 'smooth' })
  }

  return (
    <section className="team" id="team" aria-label="Leadership team">
      <div className="wrap tm-head" data-reveal>
        <h2 className="h2"><Lines text={heading} /></h2>
        {text && <p className="tm-lead">{text}</p>}
      </div>

      <div className="tm-track" ref={track} style={{ '--n': count } as React.CSSProperties}>
        <div className="tm-stage" data-drawn={drawn}>
          {members.map((m, i) => (
            <img key={m.id} className="tm-plain" src={img(m.photo) || undefined} alt="" hidden={i !== on} loading="lazy" />
          ))}
          <EngravedPortraits photos={members.map((m) => img(m.photo))} active={on} onReady={ready} />

          <div className="wrap tm-body">
            {count > 1 && (
              <div className="tm-nav" role="group" aria-label="Choose a team member">
                {members.map((m, i) => (
                  <button key={m.id} type="button" aria-pressed={i === on} aria-label={m.name} onClick={() => pick(i)}>
                    {m.name.trim().split(/\s+/)[0]}
                  </button>
                ))}
              </div>
            )}

            <div className="tm-people">
              {members.map((m, i) => {
                const [first, ...rest] = m.name.trim().split(/\s+/)
                return (
                  <article key={m.id} className="tm-person" data-on={i === on} inert={i !== on}>
                    <h3>
                      <span><i>{first}</i></span>{' '}
                      {rest.length > 0 && <span><i>{rest.join(' ')}</i></span>}
                    </h3>
                    <div className="tm-info">
                      <p className="tm-role">{m.role}</p>
                      {m.focus && <p className="tm-focus">{m.focus}</p>}
                      {m.bio ? (
                        <p className="tm-bio">{m.bio}</p>
                      ) : (
                        !!m.highlights?.length && <ul className="tm-bio">{m.highlights.map((h, k) => <li key={k}>{h.text}</li>)}</ul>
                      )}
                      {(m.email || m.linkedin) && (
                        <p className="tm-links">
                          {m.email && <a href={`mailto:${m.email}`}>Email {first}</a>}
                          {m.linkedin && <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}>LinkedIn</a>}
                        </p>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
