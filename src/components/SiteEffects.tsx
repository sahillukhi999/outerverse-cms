'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

let lenis: Lenis | null = null

/** Smooth scrolling and all scroll-linked effects. Re-binds on every page change. */
export function SiteEffects() {
  const pathname = usePathname()

  // Smooth scroll: one instance for the whole visit.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, touchMultiplier: 1.4 })
    if (!document.body.classList.contains('loaded')) lenis.stop()
    const start = () => lenis?.start()
    addEventListener('site:loaded', start)
    let raf = 0
    const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); removeEventListener('site:loaded', start); lenis?.destroy(); lenis = null }
  }, [])

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const cleanups: (() => void)[] = []

    // Jump to top on page change; honour #hash links with smooth scroll.
    if (location.hash) {
      const t = document.querySelector(location.hash)
      if (t) setTimeout(() => (lenis ? lenis.scrollTo(t as HTMLElement, { offset: -70 }) : t.scrollIntoView()), 60)
    } else if (lenis) lenis.scrollTo(0, { immediate: true })

    const onHashClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (!href.startsWith('#') || href.length < 2) return
      const t = document.querySelector(href)
      if (t && lenis) { e.preventDefault(); lenis.scrollTo(t as HTMLElement, { offset: -70 }); history.replaceState(null, '', href) }
    }
    document.addEventListener('click', onHashClick)
    cleanups.push(() => document.removeEventListener('click', onHashClick))

    // Reveal on enter.
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    cleanups.push(() => io.disconnect())

    if (still) return () => cleanups.forEach((f) => f())

    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
    const prog = (el: Element, start: number, end: number) => {
      const r = el.getBoundingClientRect(), vh = innerHeight
      return clamp((vh * start - r.top) / (vh * (start - end)), 0, 1)
    }
    const centre = (el: Element) => {
      const r = el.getBoundingClientRect(), vh = innerHeight
      if (r.bottom < 0 || r.top > vh) return null
      return (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)
    }

    const statsEl = document.querySelector('[data-stats]')
    const statEls = statsEl ? (Array.from(statsEl.children) as HTMLElement[]) : []
    const counters = statsEl ? Array.from(statsEl.querySelectorAll<HTMLElement>('[data-count]')) : []
    const scatter = [[-120, 260, -16], [60, 340, 12], [-60, 300, -10], [120, 240, 18]]
    const tilts = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'))
    const slides = Array.from(document.querySelectorAll<HTMLElement>('[data-slide]'))
    const clips = Array.from(document.querySelectorAll<HTMLElement & { _cx?: string }>('[data-clip]'))
    const par = Array.from(document.querySelectorAll<HTMLElement>('[data-par]'))
    const parIn = Array.from(document.querySelectorAll<HTMLElement>('[data-par-in]'))
    const bandsA = Array.from(document.querySelectorAll<HTMLElement>('[data-band="a"]'))
    const bandsB = Array.from(document.querySelectorAll<HTMLElement>('[data-band="b"]'))

    const update = () => {
      const y = scrollY, mobile = innerWidth < 760
      if (statsEl) {
        const sp = prog(statsEl, 1.05, 0.62), k = 1 - Math.pow(1 - sp, 3)
        statEls.forEach((el, i) => {
          const [x, yy, r] = scatter[i % scatter.length]
          el.style.transform = `translate(${x * (1 - k)}px, ${yy * (1 - k)}px) rotate(${r * (1 - k)}deg)`
          el.style.opacity = String(0.3 + 0.7 * k)
        })
        counters.forEach((c) => (c.textContent = String(Math.round(+(c.dataset.count || 0) * sp))))
      }
      tilts.forEach((el) => { const p = prog(el, 1, 0.45); el.style.transform = `rotate(${+(el.dataset.tilt || 0) * (1 - p)}deg) translateY(${60 * (1 - p)}px)` })
      slides.forEach((el) => { const tp = prog(el.parentElement!, 1.1, -0.2); el.style.transform = `translateX(${-tp * 40}%)` })
      if (!mobile) clips.forEach((pr) => {
        const op = prog(pr, 1, 0.35), cx = (18 * (1 - op)).toFixed(1)
        if (cx !== pr._cx) { pr._cx = cx; pr.style.setProperty('--cx', cx + '%'); pr.style.setProperty('--cr', (40 * (1 - op)).toFixed(0) + 'px') }
      })
      par.forEach((el) => { const c = centre(el.closest('.prow') || el); if (c !== null) el.style.transform = `translate3d(0,${(c * +(el.dataset.par || 0)).toFixed(1)}px,0)` })
      parIn.forEach((el) => { const c = centre(el.closest('.prow') || el); if (c !== null) el.style.transform = `translate3d(0,${(-8 + c * +(el.dataset.parIn || 0) * -0.5).toFixed(1)}%,0)` })
      bandsA.forEach((el) => (el.style.transform = `translateX(${-(y * 0.25) % 1000}px)`))
      bandsB.forEach((el) => (el.style.transform = `translateX(${((y * 0.25) % 1000) - 1000}px)`))
    }

    let queued = false
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; update() }) } }
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    update()
    cleanups.push(() => { removeEventListener('scroll', request); removeEventListener('resize', request) })
    return () => cleanups.forEach((f) => f())
  }, [pathname])

  return null
}
