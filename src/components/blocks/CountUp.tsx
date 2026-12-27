'use client'
import { useEffect, useRef, useState } from 'react'

/** "31+" → counts 0→31 once it scrolls into view, then shows the "+". Text like "Since 2023" is shown as is. */
export function CountUp({ value }: { value: string }) {
  const m = /^(\d+)(.*)$/.exec(value.trim())
  const target = m ? parseInt(m[1], 10) : 0
  const suffix = m ? m[2] : ''
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(m ? target : 0)

  useEffect(() => {
    if (!m || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // The server renders the final number; only a browser that allows motion counts up from 0.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setN(0)
    const el = ref.current!
    let raf = 0
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return
        io.disconnect()
        const t0 = performance.now(), dur = 1400
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur)
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!m) return <span ref={ref}>{value}</span>
  return <span ref={ref}>{n}{suffix && <sup>{suffix}</sup>}</span>
}
