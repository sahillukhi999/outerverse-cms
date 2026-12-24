'use client'
import { useState } from 'react'
import { ArrowUpRight, RiseLines, SmartLink } from '../ui'

type Props = { heading: string; text?: string | null; book?: string; email?: string | null; topics: string[] }

/** "Let's talk about what you want to build." → ["Let's talk about", "what you want to build."] */
function splitHeading(heading: string): [string, string] {
  const clean = heading.replace(/\s+/g, ' ').trim()
  const m = /^(.*?\babout) (.+)$/i.exec(clean)
  return m ? [m[1], m[2]] : ["Let's talk about", 'what you want to build.']
}

/** The headline finishes itself with the topic you point at or pick, and the email starts with it. */
export function ContactTopics({ heading, text, book, email, topics }: Props) {
  const [picked, setPicked] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [touched, setTouched] = useState(false)
  const [lead, rest] = splitHeading(heading)
  const shown = hovered || picked
  const ending = shown ? `${shown}.` : rest

  const preview = (topic: string | null) => {
    setHovered(topic)
    if (topic) setTouched(true)
  }
  const pick = (topic: string) => {
    setTouched(true)
    setHovered(null)
    setPicked((cur) => (cur === topic ? null : topic))
  }

  return (
    <>
      <h1>
        <RiseLines text={lead} />{' '}
        <span className={`ct-end${shown ? ' on' : ''}`} style={{ '--len': ending.length } as React.CSSProperties}>
          <span key={ending} className={touched ? 'ct-swap' : undefined}>
            {touched ? <span>{ending}</span> : <RiseLines text={ending} />}
          </span>
        </span>
      </h1>

      <div className="contact-grid">
        <div data-reveal>
          {text && <p className="contact-text">{text}</p>}
          <div className="contact-actions">
            {book && <SmartLink href={book} className="btn btn-o">Book a free call <ArrowUpRight /></SmartLink>}
            {email && (
              <a href={`mailto:${email}${picked ? `?subject=${encodeURIComponent(`Let's talk about ${picked}`)}` : ''}`} className="btn btn-k">
                {email} <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
        {!!topics.length && (
          <div data-reveal style={{ ['--d' as string]: '.1s' }}>
            <p className="ct-ask" id="ct-ask">What do you need? Pick one and your email to us starts with it.</p>
            <ul className="ct-list" aria-labelledby="ct-ask" onPointerLeave={() => preview(null)}>
              {topics.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    aria-pressed={picked === t}
                    onPointerEnter={(e) => { if (e.pointerType === 'mouse') preview(t) }}
                    onClick={() => pick(t)}
                  >
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  )
}
