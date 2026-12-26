'use client'
import { useEffect, useState } from 'react'

/** The page's own contents list. It stays beside the text and marks the section being read. */
export function LegalIndex({ items }: { items: { id: string; title: string }[] }) {
  const [now, setNow] = useState(items[0]?.id)
  useEffect(() => {
    // The section being read is the last one whose heading has reached the top of the screen,
    // where a click in this list also brings it.
    const mark = () => {
      const past = items.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 120)
      setNow((past.at(-1) ?? items[0])?.id)
    }
    mark()
    addEventListener('scroll', mark, { passive: true })
    return () => removeEventListener('scroll', mark)
  }, [items])
  return (
    <nav className="lg-index" aria-label="On this page">
      {items.map(({ id, title }) => (
        <a key={id} href={`#${id}`} aria-current={now === id ? 'location' : undefined}>{title}</a>
      ))}
    </nav>
  )
}
