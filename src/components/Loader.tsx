'use client'
import { useEffect, useRef } from 'react'

const COLORS = ['#F26004', '#171717', '#F3EEE8', '#F26004', '#171717', '#FFB48A', '#F26004', '#F3EEE8']

/** First-visit loader. Shows once per browser session, then hands off to the page. */
export function Loader({ enabled, siteName, logoUrl }: { enabled: boolean; siteName: string; logoUrl?: string }) {
  const barRef = useRef<HTMLElement>(null)
  const pctRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const done = () => {
      document.body.classList.add('loaded')
      window.dispatchEvent(new Event('site:loaded'))
      try { sessionStorage.setItem('ov-loaded', '1') } catch {}
    }
    let seen = false
    try { seen = sessionStorage.getItem('ov-loaded') === '1' } catch {}
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!enabled || seen || still) {
      document.body.classList.add('loaded', 'no-loader')
      window.dispatchEvent(new Event('site:loaded'))
      return
    }
    const imgs = Array.from(document.images)
    let loaded = 0, shown = 0, raf = 0
    imgs.forEach((im) => {
      if (im.complete) loaded++
      else { im.addEventListener('load', () => loaded++, { once: true }); im.addEventListener('error', () => loaded++, { once: true }) }
    })
    const t0 = performance.now()
    const tick = () => {
      const minT = Math.min(1, (performance.now() - t0) / 1600)
      const target = imgs.length ? Math.round((loaded / imgs.length) * 100) : 100
      shown += (Math.min(target, Math.round(minT * 100)) - shown) * 0.18
      const v = Math.min(100, Math.round(shown + (minT === 1 && target === 100 ? 1 : 0)))
      if (barRef.current) barRef.current.style.width = v + '%'
      if (pctRef.current) pctRef.current.textContent = v + '%'
      if (v >= 100) return done()
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const fallback = setTimeout(done, 6000)
    return () => { cancelAnimationFrame(raf); clearTimeout(fallback) }
  }, [enabled])

  return (
    <div id="loader" aria-hidden="true">
      <div className="l-stage">
        <div className="l-ring">
          {COLORS.map((c, i) => <i key={i} style={{ background: c, transform: `rotateY(${i * 45}deg) translateZ(64px)` }} />)}
        </div>
      </div>
      <div className="l-word">{logoUrl && <img src={logoUrl} alt="" />}{siteName}</div>
      <div className="l-bar"><b ref={barRef} /></div>
      <div className="l-pct" ref={pctRef}>0%</div>
    </div>
  )
}
