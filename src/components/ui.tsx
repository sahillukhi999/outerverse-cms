import Link from 'next/link'
import React from 'react'

/** Internal paths use Next links (no full reload); everything else is a plain anchor. */
export function SmartLink({ href, children, ...rest }: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href?: string | null }) {
  const url = href || '#'
  if (url.startsWith('/') && !url.startsWith('/admin') && !url.startsWith('/api')) {
    return (
      <Link href={url} {...rest}>
        {children}
      </Link>
    )
  }
  const external = /^https?:\/\//.test(url)
  return (
    <a href={url} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  )
}

/** Render text with the editor's line breaks kept. */
export function Lines({ text }: { text?: string | null }) {
  if (!text) return null
  const parts = text.split('\n')
  return (
    <>
      {parts.map((p, i) => (
        <React.Fragment key={i}>
          {p}
          {i < parts.length - 1 && <br />}
        </React.Fragment>
      ))}
    </>
  )
}

/** Big page headline: each word rises out of its own mask once the page has loaded. */
export function RiseLines({ text }: { text?: string | null }) {
  const lines = (text || '').split('\n').map((l) => l.trim()).filter(Boolean)
  return lines.map((line, l) => (
    <React.Fragment key={l}>
      {l > 0 && ' '}
      <span className="hero-line">
        {line.split(/\s+/).map((word, w) => (
          <React.Fragment key={w}>
            {w > 0 && ' '}
            <span className="hero-word"><span style={{ '--i': l * 3 + w } as React.CSSProperties}>{word}</span></span>
          </React.Fragment>
        ))}
      </span>
    </React.Fragment>
  ))
}

/** Last line of a headline that can be swapped for another; long text scales down so nothing below moves. */
export function SwapLine({ text, on, swapped }: { text: string; on: boolean; swapped: boolean }) {
  return (
    <span className={`ct-end${on ? ' on' : ''}`} style={{ '--len': text.length } as React.CSSProperties}>
      <span key={text} className={swapped ? 'ct-swap' : undefined}>
        {swapped ? <span>{text}</span> : <RiseLines text={text} />}
      </span>
    </span>
  )
}

export const ArrowUpRight = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" />
  </svg>
)

export const flagIcons: Record<string, React.ReactNode> = {
  search: (
    <>
      <circle cx="12" cy="12" r="7" />
      <path d="m17 17 6 6" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 8h20M4 14h20M4 20h20" />
      <circle cx="10" cy="8" r="2.4" fill="currentColor" />
      <circle cx="18" cy="14" r="2.4" fill="currentColor" />
      <circle cx="8" cy="20" r="2.4" fill="currentColor" />
    </>
  ),
  flag: <path d="M6 22V6M6 6h14l-3 5 3 5H6" />,
  compass: (
    <>
      <circle cx="14" cy="14" r="10" />
      <path d="m18 10-2.5 6.5L9 19l2.5-6.5z" />
    </>
  ),
  check: (
    <>
      <circle cx="14" cy="14" r="10" />
      <path d="m9 14 3.5 3.5L19 11" />
    </>
  ),
}
