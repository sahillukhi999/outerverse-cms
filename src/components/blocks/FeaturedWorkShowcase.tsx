'use client'

import { useEffect, useRef } from 'react'
import { Lines, Pill, SmartLink } from '../ui'
import { FeaturedWorkArt } from './FeaturedWorkArt'

export type ShowcaseProject = {
  id: number | string
  title: string
  slug: string
  practice?: string | null
  status?: string | null
  summary?: string | null
  imageUrl?: string
  imageAlt?: string
}

type Props = {
  pill?: string | null
  heading?: string | null
  projects: ShowcaseProject[]
  viewAll?: { label?: string | null; url?: string | null } | null
}

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

const CursorArrow = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

type CursorState = {
  active: boolean
  clientX: number
  clientY: number
  cx: number
  cy: number
  tx: number
  ty: number
  inset: number
  raf: number
}

/** Scroll-driven showcase: centered text stays fixed behind opaque project plates that rise as squares, widen smoothly at viewport center while keeping constant height, and contract back to squares exiting upward, with a movable VIEW cursor and hover-only side metadata. */
export function FeaturedWorkShowcase({ pill, heading, projects, viewAll }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const pinInnerRef = useRef<HTMLDivElement | null>(null)
  const linkRefs = useRef<(HTMLDivElement | null)[]>([])
  const frameRefs = useRef<(HTMLDivElement | null)[]>([])
  const cursorRefs = useRef<(HTMLSpanElement | null)[]>([])
  const cursorStatesRef = useRef<CursorState[]>([])
  const ctaZoneRef = useRef<HTMLDivElement | null>(null)
  const ctaMoverRef = useRef<HTMLDivElement | null>(null)

  const getCursorState = (i: number): CursorState => {
    if (!cursorStatesRef.current[i]) {
      cursorStatesRef.current[i] = { active: false, clientX: 0, clientY: 0, cx: 0, cy: 0, tx: 0, ty: 0, inset: 0, raf: 0 }
    }
    return cursorStatesRef.current[i]
  }

  const isInsideVisibleFrame = (i: number, clientX: number, clientY: number) => {
    const frame = frameRefs.current[i]
    if (!frame) return false
    const r = frame.getBoundingClientRect()
    const inset = getCursorState(i).inset
    return (
      clientX >= r.left + inset &&
      clientX <= r.right - inset &&
      clientY >= r.top &&
      clientY <= r.bottom
    )
  }

  const paintCursor = (i: number, x: number, y: number) => {
    const el = cursorRefs.current[i]
    if (!el) return
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`
  }

  const handlePointerLeave = (i: number) => {
    const st = getCursorState(i)
    st.active = false
    linkRefs.current[i]?.classList.remove('is-hovered')
  }

  const tickCursor = (i: number) => {
    const st = getCursorState(i)
    const link = linkRefs.current[i]
    if (st.active && link) {
      if (!isInsideVisibleFrame(i, st.clientX, st.clientY)) {
        handlePointerLeave(i)
        st.raf = 0
        return
      }
      const r = link.getBoundingClientRect()
      st.tx = st.clientX - r.left
      st.ty = st.clientY - r.top
    }
    st.cx += (st.tx - st.cx) * 0.2
    st.cy += (st.ty - st.cy) * 0.2
    if (st.active) paintCursor(i, st.cx, st.cy)

    if (st.active) {
      st.raf = window.requestAnimationFrame(() => tickCursor(i))
    } else {
      st.raf = 0
    }
  }

  const startCursorLoop = (i: number) => {
    const st = getCursorState(i)
    if (!st.raf) {
      st.raf = window.requestAnimationFrame(() => tickCursor(i))
    }
  }

  const handlePointerEnter = (i: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
    if (!isInsideVisibleFrame(i, e.clientX, e.clientY)) {
      handlePointerLeave(i)
      return
    }
    const link = linkRefs.current[i]
    if (!link) return
    const r = link.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const st = getCursorState(i)
    st.active = true
    st.clientX = e.clientX
    st.clientY = e.clientY
    st.cx = x
    st.cy = y
    st.tx = x
    st.ty = y
    paintCursor(i, x, y)
    link.classList.add('is-hovered')
    startCursorLoop(i)
  }

  const handlePointerMove = (i: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
    if (!isInsideVisibleFrame(i, e.clientX, e.clientY)) {
      handlePointerLeave(i)
      return
    }
    const st = getCursorState(i)
    if (!st.active) {
      handlePointerEnter(i, e)
      return
    }
    st.clientX = e.clientX
    st.clientY = e.clientY
    startCursorLoop(i)
  }

  useEffect(() => {
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const syncHeaderVisibility = () => {
      const section = sectionRef.current
      if (!section) return
      const sr = section.getBoundingClientRect()
      const hideNav = sr.top <= 40 && sr.bottom > 76
      if (hideNav) {
        document.body.classList.add('fw-nav-fast', 'in-fw')
      } else {
        document.body.classList.remove('in-fw')
      }
    }

    const syncPinVisibility = (vh: number) => {
      const pinInner = pinInnerRef.current
      const lastEl = frameRefs.current[projects.length - 1]
      if (!pinInner || !lastEl) return
      const lr = lastEl.getBoundingClientRect()
      const lastCenterY = lr.top + lr.height / 2
      const hide = lastCenterY <= vh / 2 + 4
      pinInner.style.opacity = hide ? '0' : '1'
      pinInner.style.visibility = hide ? 'hidden' : 'visible'
    }

    const resetStatic = () => {
      frameRefs.current.forEach((el, i) => {
        if (!el) return
        el.style.clipPath = 'inset(0 0px 0 0px)'
        el.style.setProperty('--p', '1')
        linkRefs.current[i]?.style.setProperty('--inset', '0px')
      })
      if (ctaMoverRef.current) {
        ctaMoverRef.current.style.transform = 'translate3d(0, 0, 0)'
        ctaMoverRef.current.style.opacity = '1'
      }
      if (pinInnerRef.current) {
        pinInnerRef.current.style.opacity = '1'
        pinInnerRef.current.style.visibility = 'visible'
      }
      syncHeaderVisibility()
    }

    if (still) {
      resetStatic()
      window.addEventListener('scroll', syncHeaderVisibility, { passive: true })
      window.addEventListener('resize', syncHeaderVisibility, { passive: true })
      return () => {
        window.removeEventListener('scroll', syncHeaderVisibility)
        window.removeEventListener('resize', syncHeaderVisibility)
        document.body.classList.remove('in-fw', 'fw-nav-fast')
        cursorStatesRef.current.forEach((st) => st?.raf && window.cancelAnimationFrame(st.raf))
      }
    }

    const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

    const update = () => {
      const vh = window.innerHeight || 900
      const vw = window.innerWidth || 1440
      const stacked = vw <= 1024

      if (stacked) {
        frameRefs.current.forEach((el, i) => {
          if (!el) return
          el.style.clipPath = 'none'
          el.style.setProperty('--p', '1')
          linkRefs.current[i]?.style.setProperty('--inset', '0px')
          getCursorState(i).inset = 0
          if (getCursorState(i).active) handlePointerLeave(i)
        })
        if (pinInnerRef.current) {
          pinInnerRef.current.style.opacity = '1'
          pinInnerRef.current.style.visibility = 'visible'
        }
        if (ctaMoverRef.current) {
          ctaMoverRef.current.style.transform = 'translate3d(0, 0, 0)'
          ctaMoverRef.current.style.opacity = '1'
        }
        syncHeaderVisibility()
        return
      }

      frameRefs.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const centerY = r.top + r.height / 2
        const delta = Math.abs(centerY - vh / 2)

        // Hold full landscape width around center (±8%vh), smoothly contracting to square by ±50%vh.
        const norm = clamp((delta - vh * 0.08) / (vh * 0.42), 0, 1)
        const eased = norm * norm * (3 - 2 * norm)
        const maxInset = Math.max(0, (r.width - r.height) / 2)
        const inset = maxInset * eased
        const progress = 1 - eased

        el.style.clipPath = `inset(0 ${inset.toFixed(1)}px 0 ${inset.toFixed(1)}px)`
        el.style.setProperty('--p', progress.toFixed(3))
        linkRefs.current[i]?.style.setProperty('--inset', `${inset.toFixed(1)}px`)

        const st = getCursorState(i)
        st.inset = inset
        if (st.active && !isInsideVisibleFrame(i, st.clientX, st.clientY)) {
          handlePointerLeave(i)
        }
      })

      syncPinVisibility(vh)
      syncHeaderVisibility()

      const zone = ctaZoneRef.current
      const mover = ctaMoverRef.current
      if (zone && mover) {
        const zr = zone.getBoundingClientRect()
        const raw = clamp((vh * 0.96 - zr.top) / (vh * 0.34), 0, 1)
        const ce = 1 - Math.pow(1 - raw, 3)
        mover.style.transform = `translate3d(0, ${((1 - ce) * 72).toFixed(1)}px, 0)`
        mover.style.opacity = ce.toFixed(3)
      }
    }

    let raf = 0
    const request = () => {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        raf = 0
        update()
      })
    }

    const hideAll = () => {
      cursorStatesRef.current.forEach((_, i) => handlePointerLeave(i))
    }

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request, { passive: true })
    window.addEventListener('site:loaded', request)
    window.addEventListener('blur', hideAll)
    document.addEventListener('pointerleave', hideAll)

    const ro = new ResizeObserver(request)
    if (sectionRef.current) ro.observe(sectionRef.current)

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      window.removeEventListener('site:loaded', request)
      window.removeEventListener('blur', hideAll)
      document.removeEventListener('pointerleave', hideAll)
      ro.disconnect()
      document.body.classList.remove('in-fw', 'fw-nav-fast')
      cursorStatesRef.current.forEach((st) => st?.raf && window.cancelAnimationFrame(st.raf))
    }
  }, [projects.length])

  const showPill = Boolean(
    pill && (!heading || pill.trim().toLowerCase() !== heading.replace(/\s+/g, ' ').trim().toLowerCase()),
  )

  if (!projects.length) {
    if (!pill && !heading && !viewAll?.label) return null
    return (
      <section className="fw fw-empty">
        <div className="wrap center">
          {showPill && <Pill text={pill} />}
          {heading && (
            <h2 className="fw-h2" style={showPill ? { marginTop: 18 } : undefined}>
              <Lines text={heading} />
            </h2>
          )}
          {viewAll?.label && viewAll?.url && (
            <div className="fw-cta-zone is-static">
              <SmartLink href={viewAll.url} className="fw-cta-btn">
                <span>{viewAll.label}</span>
                <span className="fw-cta-ico" aria-hidden="true">
                  <ArrowRight />
                </span>
              </SmartLink>
            </div>
          )}
        </div>
      </section>
    )
  }

  return (
    <section className="fw" ref={sectionRef} aria-label={heading?.replace(/\n/g, ' ') || 'Selected work'}>
      <div className="fw-stage">
        <div className="fw-pin">
          <div className="fw-pin-inner" ref={pinInnerRef}>
            {showPill && <Pill text={pill} />}
            {heading && (
              <h2 className="fw-h2">
                <Lines text={heading} />
              </h2>
            )}
          </div>
        </div>

        <div className="fw-track">
          {projects.map((p, i) => (
            <article key={p.id} className="fw-item">
              <div className="fw-item-pin">
                <div
                  className="fw-link"
                  ref={(el) => {
                    linkRefs.current[i] = el
                  }}
                >
                  <SmartLink
                    href={`/projects/${p.slug}`}
                    className="fw-hit"
                    aria-label={`${p.title}${p.practice ? ` — ${p.practice}` : ''}`}
                  >
                    <div
                      className="fw-card-frame"
                      ref={(el) => {
                        frameRefs.current[i] = el
                      }}
                      onPointerEnter={(e) => handlePointerEnter(i, e)}
                      onPointerMove={(e) => handlePointerMove(i, e)}
                      onPointerLeave={() => handlePointerLeave(i)}
                      onPointerCancel={() => handlePointerLeave(i)}
                    >
                      <div className="fw-media">
                        <FeaturedWorkArt
                          slug={p.slug}
                          title={p.title}
                          practice={p.practice}
                          status={p.status}
                          imageUrl={p.imageUrl}
                          imageAlt={p.imageAlt}
                        />
                      </div>
                    </div>
                    <div className="fw-mobile-meta">
                      <h3 className="fw-mobile-title">{p.title}</h3>
                      {p.practice && <span className="fw-mobile-type">{p.practice}</span>}
                    </div>
                  </SmartLink>

                  <span className="fw-side fw-side-left" aria-hidden="true">
                    {p.title}
                  </span>
                  {p.practice && (
                    <span className="fw-side fw-side-right" aria-hidden="true">
                      {p.practice}
                    </span>
                  )}

                  <span
                    className="fw-cursor"
                    aria-hidden="true"
                    ref={(el) => {
                      cursorRefs.current[i] = el
                    }}
                  >
                    <span className="fw-cursor-inner">
                      <span>View</span>
                      <CursorArrow />
                    </span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {viewAll?.label && viewAll?.url && (
        <div className="fw-cta-zone" ref={ctaZoneRef}>
          <div className="fw-cta-mover" ref={ctaMoverRef}>
            <SmartLink href={viewAll.url} className="fw-cta-btn">
              <span>{viewAll.label}</span>
              <span className="fw-cta-ico" aria-hidden="true">
                <ArrowRight />
              </span>
            </SmartLink>
          </div>
        </div>
      )}
    </section>
  )
}
