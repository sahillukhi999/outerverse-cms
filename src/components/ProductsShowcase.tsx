'use client'

import { useEffect, useRef, useState } from 'react'
import { SmartLink } from './ui'

export type ShowcaseProduct = {
  id: number | string
  name: string
  tag: string
  link: string
  imageUrl: string
  imageAlt: string
}

/** Share of a screen of scrolling that one image takes to wipe in, and its row to light up. */
const WIPE = 0.9
const ROW = 0.28
const DIM = 0.28

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const pad2 = (n: number) => String(n).padStart(2, '0')

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)
const UP_RIGHT = 'M17.25 15.25V6.75H8.75M17 7 6.75 17.25'

/**
 * Products page. Desktop: the title and numbered list stay fixed on the left while each product image
 * wipes in from the bottom-right corner on the right as you scroll, or when its name is clicked. Below 992px: a slider with arrows.
 */
export function ProductsShowcase({ heading, items }: { heading: [string, string]; items: ShowcaseProduct[] }) {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const rowRefs = useRef<(HTMLLIElement | null)[]>([])
  const hintRef = useRef<HTMLButtonElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const [ready, setReady] = useState(false)
  const [current, setCurrent] = useState(0)
  const count = items.length

  // Play the entrance once the site loader has gone.
  useEffect(() => {
    const show = () => setReady(true)
    if (document.body.classList.contains('loaded')) {
      const raf = requestAnimationFrame(show)
      return () => cancelAnimationFrame(raf)
    }
    addEventListener('site:loaded', show)
    return () => removeEventListener('site:loaded', show)
  }, [])

  // Scroll-linked wipe, zoom and list highlight.
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const update = () => {
      raf = 0
      const section = sectionRef.current
      const pin = pinRef.current
      if (!section || !pin) return
      const k = -section.getBoundingClientRect().top / pin.offsetHeight
      const wipe = (i: number) => (i < count ? clamp01((k - i) / WIPE) : 0)
      const lit = (i: number) => (i < count ? clamp01((k - i) / ROW) : 0)
      const hint = hintRef.current
      if (hint) {
        const left = 1 - clamp01(k / 0.15)
        hint.style.opacity = String(left)
        hint.style.visibility = left ? 'visible' : 'hidden'
      }
      for (let i = 0; i < count; i++) {
        const row = rowRefs.current[i]
        const slide = slideRefs.current[i]
        if (row) row.style.opacity = String(DIM + (1 - DIM) * (lit(i) - lit(i + 1)))
        if (!slide) continue
        const t = wipe(i)
        const v = still ? (t >= 0.5 ? 0 : 100) : (1 - easeInOut(t)) * 100
        slide.style.clipPath = `polygon(${v}% ${v}%, 100% ${v}%, 100% 100%, ${v}% 100%)`
        // Not started yet, or fully covered by the next image: out of the way of clicks and Tab.
        slide.style.visibility = v >= 100 || wipe(i + 1) >= 1 ? 'hidden' : 'visible'
        const img = slide.querySelector('img')
        if (img && !still) img.style.transform = `scale(${1.1 - 0.1 * t + 0.2 * wipe(i + 1)})`
      }
    }
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
    }
  }, [count])

  /** Scroll to where a product's image is fully open. */
  const showProduct = (i: number) => {
    const section = sectionRef.current
    const pin = pinRef.current
    if (!section || !pin) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = section.getBoundingClientRect().top + scrollY + (i + WIPE + 0.04) * pin.offsetHeight
    window.scrollTo({ top, behavior: still ? 'auto' : 'smooth' })
  }

  // Round VIEW cursor (same as Selected Work) that follows the mouse over a linked image.
  useEffect(() => {
    const panel = panelRef.current
    const cursor = cursorRef.current
    if (!panel || !cursor) return
    let raf = 0
    let on = false
    let x = 0, y = 0, tx = 0, ty = 0
    const tick = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      raf = on || Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(tick) : 0
    }
    const hide = () => {
      on = false
      panel.classList.remove('is-hovered')
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !(e.target as Element).closest('a')) return hide()
      const r = panel.getBoundingClientRect()
      tx = e.clientX - r.left
      ty = e.clientY - r.top
      if (!on) {
        on = true
        x = tx
        y = ty
        panel.classList.add('is-hovered')
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    panel.addEventListener('pointermove', move)
    panel.addEventListener('pointerleave', hide)
    return () => {
      cancelAnimationFrame(raf)
      panel.removeEventListener('pointermove', move)
      panel.removeEventListener('pointerleave', hide)
    }
  }, [])

  return (
    <section ref={sectionRef} className={`ps${ready ? ' is-in' : ''}`} style={{ ['--n' as string]: count }}>
      <div className="ps-pin" ref={pinRef}>
        <div className="ps-head">
          <h1>
            <span className="ps-line">{heading[0]} </span>
            <span className="ps-line ps-line-b">{heading[1]}</span>
          </h1>
        </div>

        <ol className="ps-list">
          {items.map((p, i) => (
            <li
              key={p.id}
              ref={(el) => { rowRefs.current[i] = el }}
              style={{ ['--from' as string]: `${i === count - 1 ? 100 : (count + 1 - i) * 100}%` }}
            >
              <button type="button" onClick={() => showProduct(i)}>
                <span className="ps-num">{pad2(i + 1)}.</span>
                <span className="ps-name">{p.name}</span>
                {p.tag && <span className="ps-tag">{p.tag}</span>}
              </button>
            </li>
          ))}
        </ol>

        <div className="ps-panel" ref={panelRef}>
          {items.map((p, i) => (
            <div key={p.id} className="ps-slide" ref={(el) => { slideRefs.current[i] = el }}>
              {p.link ? (
                <SmartLink href={p.link} aria-label={`View ${p.name}`}>
                  <img src={p.imageUrl} alt={p.imageAlt} loading="lazy" />
                </SmartLink>
              ) : (
                <img src={p.imageUrl} alt={p.imageAlt} loading="lazy" />
              )}
            </div>
          ))}
          <span className="fw-cursor" ref={cursorRef} aria-hidden="true">
            <span className="fw-cursor-inner">
              <span>View</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </span>
        </div>

        {count > 0 && (
          <button type="button" className="sh-scroll ps-scroll" ref={hintRef} onClick={() => showProduct(0)} aria-label="Scroll to the first product"><i /></button>
        )}

        {count > 0 && (
          <div className="ps-slider">
            <div className="ps-stack">
              {items.map((p, i) => (
                <div key={p.id} className={`ps-card ${i < current ? 'is-past' : i === current ? 'is-now' : 'is-next'}`} inert={i !== current}>
                  <div className="ps-mask"><img src={p.imageUrl} alt={p.imageAlt} loading="lazy" /></div>
                  <div className="ps-info">
                    {p.tag && <span className="ps-tag">{p.tag}</span>}
                    {p.link ? (
                      <SmartLink href={p.link} className="ps-name">{p.name} <Arrow d={UP_RIGHT} /></SmartLink>
                    ) : (
                      <span className="ps-name">{p.name}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="ps-nav">
              <button type="button" aria-label="Previous product" disabled={current === 0} onClick={() => setCurrent((c) => Math.max(0, c - 1))}>
                <Arrow d="M20 12H4M10 6l-6 6 6 6" />
              </button>
              <span aria-live="polite">{pad2(current + 1)}</span>
              <button type="button" aria-label="Next product" disabled={current === count - 1} onClick={() => setCurrent((c) => Math.min(count - 1, c + 1))}>
                <Arrow d="M4 12h16M14 6l6 6-6 6" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
