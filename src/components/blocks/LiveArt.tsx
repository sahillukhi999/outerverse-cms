'use client'
import { useEffect, useRef, useState } from 'react'

/** Wraps an animated illustration. Its loop (the .sc-* classes) starts when it scrolls into view and pauses when it leaves. */
export function LiveArt({ className, viewBox, children }: { className: string; viewBox: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.25 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div className={`${className} sc${live ? ' live' : ''}`} ref={ref} aria-hidden="true">
      <svg viewBox={viewBox} fill="none" focusable="false">{children}</svg>
    </div>
  )
}
