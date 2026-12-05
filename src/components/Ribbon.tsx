'use client'
import { useEffect, useRef } from 'react'
import { ServiceIcon } from './ServiceIcon'

export type RibbonService = { name: string; icon?: string | null; color?: string | null }

/** Footer: service tiles (or images) ride along an orange curve. */
export function Ribbon({ images = [], services = [] }: { images?: string[]; services?: RibbonService[] }) {
  const ribRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  useEffect(() => {
    const rib = ribRef.current!, path = pathRef.current!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const chips = Array.from(rib.querySelectorAll<HTMLElement>('.chip'))
    const L = path.getTotalLength()
    let off = 0, visible = false, raf = 0
    const io = new IntersectionObserver((es) => (visible = es[0].isIntersecting))
    io.observe(rib)
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const w = rib.clientWidth, h = rib.clientHeight
      chips.forEach((c, i) => {
        const s = ((i / chips.length) * L + off) % L
        const p = path.getPointAtLength(s), q = path.getPointAtLength(Math.min(L, s + 2))
        const a = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI
        c.style.left = (p.x / 1440) * w + 'px'
        c.style.top = (p.y / 260) * h + 'px'
        c.style.transform = `rotate(${a * 0.6}deg)`
      })
      if (!still) off += 0.6
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [images, services])
  return (
    <div className="ribbon" ref={ribRef} aria-hidden="true">
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path ref={pathRef} d="M-20 170 C 200 60, 380 240, 620 140 S 1000 40, 1200 150 S 1400 190, 1460 110" fill="none" stroke="#F26004" strokeWidth="46" strokeLinecap="round" />
      </svg>
      {services.length
        ? services.map((sv, i) => <div className={`chip rbs rb-${sv.color || 'c'}`} key={i}><ServiceIcon name={sv.icon} size={26} /><span>{sv.name}</span></div>)
        : images.map((src, i) => <div className="chip" key={i}><img src={src} alt="" /></div>)}
    </div>
  )
}
