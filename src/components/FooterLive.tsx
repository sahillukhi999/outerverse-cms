'use client'
import React, { useEffect, useRef, useState } from 'react'
import { localTime } from '@/lib/localTime'

/** Clock time in an office's own time zone. Empty until mounted, so the cached page never shows an old time. */
export function OfficeTime({ zone }: { zone: string }) {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(localTime(zone).time)
    tick()
    const id = setInterval(tick, 5000)
    return () => clearInterval(id)
  }, [zone])
  return <time className="fl-time">{time || '\u00a0'}</time>
}

/** The closing wordmark: letters rise as it scrolls into view, and a leading "O" looks back at the visitor. */
export function FooterMark({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const eyesRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still) return
    if (el.getBoundingClientRect().top > innerHeight) el.classList.add('wait')

    const look = (e: PointerEvent) => {
      const eyes = eyesRef.current
      if (!eyes || e.pointerType === 'touch') return
      const r = eyes.parentElement!.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
      const m = Math.hypot(dx, dy) || 1, k = Math.min(1, m / 140)
      eyes.classList.add('track')
      eyes.style.transform = `translate(${((dx / m) * k * 0.045).toFixed(3)}em, ${((dy / m) * k * 0.085).toFixed(3)}em)`
    }
    const io = new IntersectionObserver(([e]) => {
      el.classList.toggle('live', e.isIntersecting)
      removeEventListener('pointermove', look)
      if (!e.isIntersecting) return
      el.classList.remove('wait')
      addEventListener('pointermove', look, { passive: true })
    }, { threshold: 0.15 })
    // The letters are moved out of view while waiting, so watch the box that holds them.
    io.observe(el)
    return () => { io.disconnect(); removeEventListener('pointermove', look) }
  }, [])

  return (
    <div className="wrap big-mark" ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="fm">
        {[...text].map((ch, i) => (
          <span key={i} className={`fm-ch${i === 0 && /o/i.test(ch) ? ' fm-o' : ''}`} style={{ '--i': i } as React.CSSProperties}>
            {ch === ' ' ? '\u00a0' : ch}
            {i === 0 && /o/i.test(ch) && <span className="fm-eyes" ref={eyesRef}><i /><i /></span>}
          </span>
        ))}
      </span>
    </div>
  )
}
