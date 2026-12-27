import React from 'react'
import { slugify } from '@/lib/slug'
import { LegalIndex } from './LegalIndex'
import { ArrowUpRight, SmartLink } from './ui'

export type LegalStyle = 'privacy' | 'terms' | 'cookies' | 'deletion' | 'plain'
export type LegalContact = { name?: string | null; address?: string | null; phone?: string | null; email?: string | null }
export type LegalDoc = { title: string; style: LegalStyle; updated?: string | null; intro?: string | null; sections: { title: string; text: string[] }[] }

const curl = (s: string) => s.replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’')

/** Turns the light marks typed in the CMS, and bare email addresses, into elements. */
function Rich({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\)|[\w.]+@[\w.]+\w)/).map((part, i) => {
    if (i % 2 === 0) return curl(part)
    if (part.startsWith('**')) return <span key={i} className="lg-key">{curl(part.slice(2, -2))}</span>
    const link = /^\[(.+)\]\((.+)\)$/.exec(part)
    return <SmartLink key={i} href={link ? link[2] : `mailto:${part}`}>{link ? link[1] : part}</SmartLink>
  })
}

const CHIPS = [[34, 30, 7], [62, 24, 5], [50, 52, 8], [26, 60, 5.5], [72, 50, 6], [44, 78, 6], [70, 76, 5]]
/** Each bite is a few tooth marks: x, y, radius. */
const BITES = [
  [[88, 6, 15], [98, 25, 13], [72, -2, 10]],
  [[96, 45, 14], [84, 27, 12], [99, 62, 10]],
  [[90, 82, 15], [98, 68, 11], [72, 98, 12]],
]

/** An "o" that is a cookie. With `eaten` it loses three bites, then a fresh one takes its place. */
const Cookie = ({ eaten }: { eaten?: boolean }) => (
  <span className={`lg-cookie${eaten ? ' eaten' : ''}`}>
    <svg viewBox="0 0 100 100">
      {eaten && (
        <mask id="lg-bites" maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140">
          <rect x="-20" y="-20" width="140" height="140" fill="#fff" />
          {BITES.map((b, i) => (
            <g key={i} className={`lg-bite b${i + 1}`}>{b.map(([x, y, r]) => <circle key={x + y} cx={x} cy={y} r={r} />)}</g>
          ))}
        </mask>
      )}
      <g mask={eaten ? 'url(#lg-bites)' : undefined}>
        <circle cx="50" cy="50" r="50" fill="var(--orange)" />
        {CHIPS.map(([x, y, r]) => <circle key={x + y} cx={x} cy={y} r={r} fill="var(--ink)" />)}
      </g>
      {eaten && [[84, 16, 5.5, 1, 26], [92, 24, 3.5, 1, -34], [90, 46, 6, 2, -14], [82, 38, 3, 2, 50], [86, 80, 4.5, 3, 5], [78, 88, 3, 3, -4]].map(([x, y, r, b, drift]) => (
        <circle key={x + y} className={`lg-crumb b${b}`} cx={x} cy={y} r={r} fill="var(--orange)" style={{ '--at': `${y + r}px`, '--drift': `${drift}px` } as React.CSSProperties} />
      ))}
    </svg>
  </span>
)

/** The headline of each page acts out what the page is about. */
function Title({ slug, title }: { slug: LegalStyle; title: string }) {
  if (slug === 'privacy') return <><span className="lg-word lg-bar">Privacy</span> <span className="lg-word lg-bar two">Policy</span></>
  if (slug === 'cookies') return <><span className="lg-word">C<Cookie /><Cookie eaten />kie</span> <span className="lg-word">Policy</span></>
  if (slug === 'terms') return <><span className="lg-word">Terms of</span> <span className="lg-word">Service</span></>
  if (slug === 'deletion') {
    // "Data" is backspaced letter by letter, then typed back. Each caret sits after one letter (c0 before the first).
    return (
      <>
        <span className="lg-word lg-del">
          <i className="lg-caret c0" />
          {[...'Data'].map((ch, i) => <span key={i} className={`lg-ch l${i}`}>{ch}<i className={`lg-caret c${i + 1}`} /></span>)}
        </span>{' '}
        <span className="lg-word">Deletion</span>
      </>
    )
  }
  return <>{title.split(' ').map((w, i) => <React.Fragment key={i}>{i > 0 && ' '}<span className="lg-word">{w}</span></React.Fragment>)}</>
}

/** One policy page. Everything comes from the CMS: the page's Legal document block, and Site settings → Legal. */
export function LegalPage({ doc, contact: c, others }: { doc: LegalDoc; contact: LegalContact; others: { url: string; title: string }[] }) {
  const slug = doc.style
  const items = [...doc.sections.map((s) => s.title), 'Contact us'].map((title) => ({ id: slugify(title), title }))
  return (
    <article className={`lg lg-${slug}`}>
      <div className="wrap">
        <div className="lg-top">
          <h1 aria-label={doc.title}><span className="lg-title" aria-hidden="true"><Title slug={slug} title={doc.title} /></span></h1>
          <div className="lg-line">
            {slug === 'terms' && (
              <svg className="lg-sign" viewBox="0 0 420 170" fill="none" aria-hidden="true">
                <path pathLength="1" d="M92 38C52 24 14 62 16 102C18 138 58 142 82 108C104 76 104 34 74 30C54 28 50 52 76 60C104 68 124 60 134 72C142 84 118 116 130 120C142 122 158 92 162 76C158 96 154 120 166 120C178 120 186 92 200 40C194 72 180 116 192 121C202 124 212 108 220 98C232 92 240 76 230 74C216 74 208 118 226 121C244 122 252 96 260 78C258 90 266 84 276 80C270 98 264 120 276 121C290 122 300 70 304 44C304 78 306 104 312 120C330 100 346 66 356 30C350 76 322 150 290 158C250 166 330 112 406 104" />
              </svg>
            )}
          </div>
          {doc.updated && <p className="lg-date">{doc.updated}</p>}
        </div>

        <div className="lg-body">
          <LegalIndex items={items} />
          <div className="lg-text">
            {doc.intro && <p className="lg-intro" data-reveal><Rich text={doc.intro} /></p>}
            <details className="lg-jump">
              <summary>On this page</summary>
              {items.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
            </details>
            {doc.sections.map((s, i) => (
              <section key={i} id={items[i].id}>
                <h2>{s.title}</h2>
                {s.text.map((t, k) => <p key={k} data-reveal><Rich text={t} /></p>)}
              </section>
            ))}
            <section id="contact-us">
              <h2>Contact us</h2>
              <address data-reveal>
                {c.name}{c.name && c.address && <br />}{c.address}
                {c.phone && <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a>}
                {c.email && <a href={`mailto:${c.email}`}>{c.email}</a>}
              </address>
            </section>
          </div>
        </div>

        {!!others.length && (
          <nav className="lg-more" aria-label="Other policies">
            {others.map((o) => (
              <SmartLink key={o.url} href={o.url}><span>{o.title}</span><ArrowUpRight size={40} /></SmartLink>
            ))}
          </nav>
        )}
      </div>
    </article>
  )
}
