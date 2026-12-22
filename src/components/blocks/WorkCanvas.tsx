'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SmartLink } from '../ui'
import { FeaturedWorkArt } from './FeaturedWorkArt'

export type WorkTile = {
  id: number | string
  slug: string
  title: string
  practice: string
  summary: string
  status: string
  featured: boolean
  imageUrl?: string
  imageAlt: string
  aspectRatio: number
}

type CursorMode = 'hidden' | 'drag-left' | 'drag-right' | 'drag-bottom' | 'dragging'

const EDGE_ZONE = 96
/** Radius of the round DRAG cursor plus breathing room, so it stays a whole circle at the screen edge. */
const CURSOR_INSET = 56 + 10

const ChevronLeft = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 18l-6-6 6-6" />
  </svg>
)

const DragArrow = ({ className, d }: { className: string; d: string }) => (
  <svg className={className} width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

const mod = (n: number, m: number) => ((n % m) + m) % m

/** Infinite 2D staggered pannable work wall inspired by wowww.art/work, with a round DRAG cursor at the screen edges. Clicking a cover opens its case study. */
export function WorkCanvas({ items, heading }: { items: WorkTile[]; heading: string }) {
  const wallRef = useRef<HTMLDivElement | null>(null)
  const tileRefs = useRef<(HTMLDivElement | null)[]>([])
  const cursorRef = useRef<HTMLDivElement | null>(null)

  const [accessible, setAccessible] = useState(false)

  // Mutable camera & pointer state kept outside React renders for 60/120fps motion.
  const camRef = useRef({
    ox: 0,
    oy: 0,
    vx: 0,
    vy: 0,
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastT: 0,
    activePointerId: -1,
    initialized: false,
    cw: 388,
    ch: 279,
    gap: 8.4,
    cellW: 396.4,
    cellH: 287.4,
    periodX: 2775,
    periodY: 1437,
  })

  const curRef = useRef<{
    x: number
    y: number
    tx: number
    ty: number
    visible: boolean
    mode: CursorMode
    overChrome: boolean
    raf: number
  }>({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    visible: false,
    mode: 'hidden',
    overChrome: false,
    raf: 0,
  })

  // Build a stable staggered grid sized to cover any viewport seamlessly with zero empty slots.
  const grid = useMemo(() => {
    if (!items.length) return { rows: 0, cols: 0, tiles: [] as { key: string; row: number; col: number; item: WorkTile }[] }
    const rows = items.length >= 15 ? 5 : 3
    const cols = Math.max(7, Math.ceil(items.length / rows))
    const tiles: { key: string; row: number; col: number; item: WorkTile }[] = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = (r * cols + c) % items.length
        tiles.push({ key: `${r}-${c}-${items[idx].id}`, row: r, col: c, item: items[idx] })
      }
    }
    return { rows, cols, tiles }
  }, [items])

  const setCursorMode = useCallback((mode: CursorMode) => {
    const el = cursorRef.current
    const st = curRef.current
    if (!el || st.mode === mode) return
    st.mode = mode
    el.dataset.mode = mode
    if (wallRef.current) wallRef.current.dataset.cursor = mode
  }, [])

  const evaluateCursorMode = useCallback(
    (x: number, y: number) => {
      const st = curRef.current
      if (accessible || !st.visible) {
        setCursorMode('hidden')
        return
      }
      if (st.overChrome) {
        setCursorMode('hidden')
        return
      }
      if (camRef.current.dragging) {
        setCursorMode('dragging')
        return
      }
      const vw = window.innerWidth || 1440
      const vh = window.innerHeight || 900
      if (x <= EDGE_ZONE) {
        setCursorMode('drag-left')
      } else if (x >= vw - EDGE_ZONE) {
        setCursorMode('drag-right')
      } else if (y >= vh - EDGE_ZONE) {
        setCursorMode('drag-bottom')
      } else {
        setCursorMode('hidden')
      }
    },
    [accessible, setCursorMode],
  )

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const sync = () => setAccessible(Boolean(mq?.matches))
    sync()
    mq?.addEventListener?.('change', sync)
    return () => mq?.removeEventListener?.('change', sync)
  }, [])

  // Global custom cursor tracker (fine pointers only).
  useEffect(() => {
    if (accessible) return
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
    if (!fine) return

    const tick = () => {
      const st = curRef.current
      const el = cursorRef.current
      st.x += (st.tx - st.x) * 0.24
      st.y += (st.ty - st.y) * 0.24
      if (el) {
        el.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0)`
      }
      if (Math.abs(st.tx - st.x) > 0.2 || Math.abs(st.ty - st.y) > 0.2) {
        st.raf = window.requestAnimationFrame(tick)
      } else {
        st.raf = 0
      }
    }

    const start = () => {
      if (!curRef.current.raf) {
        curRef.current.raf = window.requestAnimationFrame(tick)
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      const st = curRef.current
      const target = e.target as HTMLElement | null
      st.overChrome = Boolean(target?.closest('.wc-back, #hdr'))
      if (!st.visible) {
        st.visible = true
        st.x = e.clientX
        st.y = e.clientY
      }
      evaluateCursorMode(e.clientX, e.clientY)
      const round = st.mode.startsWith('drag')
      st.tx = round ? Math.max(CURSOR_INSET, Math.min(window.innerWidth - CURSOR_INSET, e.clientX)) : e.clientX
      st.ty = round ? Math.max(CURSOR_INSET, Math.min(window.innerHeight - CURSOR_INSET, e.clientY)) : e.clientY
      start()
    }

    const onLeave = () => {
      curRef.current.visible = false
      setCursorMode('hidden')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('blur', onLeave)
    document.addEventListener('pointerleave', onLeave)

    return () => {
      if (curRef.current.raf) window.cancelAnimationFrame(curRef.current.raf)
      curRef.current.raf = 0
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('blur', onLeave)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [accessible, evaluateCursorMode, setCursorMode])

  // Infinite staggered 2D canvas engine (drag + inertia + wheel/trackpad + arrow keys).
  useEffect(() => {
    if (accessible || !grid.tiles.length) return
    const wall = wallRef.current
    if (!wall) return

    const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))
    let prevVw = window.innerWidth || 1440
    let prevVh = window.innerHeight || 900

    const measure = () => {
      const vw = window.innerWidth || 1440
      const vh = window.innerHeight || 900
      const cam = camRef.current
      const hadCam = cam.initialized
      const centerCol = hadCam ? (cam.ox + prevVw / 2) / cam.cellW : Math.floor(grid.cols / 2) + 0.5
      const centerRow = hadCam ? (cam.oy + prevVh / 2) / cam.cellH : Math.floor(grid.rows / 2) + 0.5
      const ch = clamp(vh * 0.31, 190, 420)
      const cw = ch * 1.39
      const gap = Math.max(6, ch * 0.03)
      const cellW = cw + gap
      const cellH = ch + gap
      cam.ch = ch
      cam.cw = cw
      cam.gap = gap
      cam.cellW = cellW
      cam.cellH = cellH
      cam.periodX = grid.cols * cellW
      cam.periodY = grid.rows * cellH

      wall.style.setProperty('--ch', `${ch.toFixed(2)}px`)
      wall.style.setProperty('--cw', `${cw.toFixed(2)}px`)
      wall.style.setProperty('--g', `${gap.toFixed(2)}px`)

      // Keep the exact logical tile dead-center across initial mount and any viewport resize.
      if (!hadCam) {
        cam.initialized = true
        cam.ox = Math.floor(grid.cols / 2) * cellW + cw / 2 - vw / 2
        cam.oy = Math.floor(grid.rows / 2) * cellH + ch / 2 - vh / 2
      } else {
        cam.ox = centerCol * cellW - vw / 2
        cam.oy = centerRow * cellH - vh / 2
      }
      prevVw = vw
      prevVh = vh
    }

    const layout = () => {
      const cam = camRef.current
      const { ox, oy, cellW, cellH, periodX, periodY } = cam
      for (let i = 0; i < grid.tiles.length; i++) {
        const el = tileRefs.current[i]
        if (!el) continue
        const t = grid.tiles[i]
        const rawY = t.row * cellH - oy + cellH
        const bandY = Math.floor(rawY / periodY)
        const sy = rawY - bandY * periodY - cellH
        const rawX = t.col * cellW - ox + bandY * cellW + cellW
        const sx = mod(rawX, periodX) - cellW
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`
      }
    }

    let raf = 0
    const tick = () => {
      const cam = camRef.current
      if (!cam.dragging && (Math.abs(cam.vx) > 0.04 || Math.abs(cam.vy) > 0.04)) {
        cam.ox += cam.vx
        cam.oy += cam.vy
        cam.vx *= 0.92
        cam.vy *= 0.92
        layout()
        raf = window.requestAnimationFrame(tick)
      } else {
        if (!cam.dragging) {
          cam.vx = 0
          cam.vy = 0
        }
        layout()
        raf = 0
      }
    }

    const wake = () => {
      if (!raf) raf = window.requestAnimationFrame(tick)
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      const target = e.target as HTMLElement | null
      if (target?.closest('.wc-back, #hdr')) return
      const cam = camRef.current
      cam.dragging = true
      cam.moved = false
      cam.activePointerId = e.pointerId
      cam.startX = e.clientX
      cam.startY = e.clientY
      cam.lastX = e.clientX
      cam.lastY = e.clientY
      cam.lastT = performance.now()
      cam.vx = 0
      cam.vy = 0
    }

    const onMove = (e: PointerEvent) => {
      const cam = camRef.current
      if (!cam.dragging || e.pointerId !== cam.activePointerId) return
      const dxTotal = e.clientX - cam.startX
      const dyTotal = e.clientY - cam.startY
      if (!cam.moved && Math.hypot(dxTotal, dyTotal) >= 6) {
        cam.moved = true
        wall.dataset.dragging = 'true'
        evaluateCursorMode(e.clientX, e.clientY)
      }
      const dx = e.clientX - cam.lastX
      const dy = e.clientY - cam.lastY
      const now = performance.now()
      const dt = Math.max(8, now - cam.lastT)
      cam.ox -= dx
      cam.oy -= dy
      const scale = 16.67 / dt
      cam.vx = cam.vx * 0.45 + (-dx * scale) * 0.55
      cam.vy = cam.vy * 0.45 + (-dy * scale) * 0.55
      cam.lastX = e.clientX
      cam.lastY = e.clientY
      cam.lastT = now
      layout()
    }

    const onUp = (e: PointerEvent) => {
      const cam = camRef.current
      if (!cam.dragging || e.pointerId !== cam.activePointerId) return
      cam.dragging = false
      cam.activePointerId = -1
      delete wall.dataset.dragging
      // Clamp peak inertia so fast flicks feel crisp, never chaotic.
      cam.vx = clamp(cam.vx, -38, 38)
      cam.vy = clamp(cam.vy, -38, 38)
      evaluateCursorMode(e.clientX, e.clientY)
      wake()
      if (cam.moved) {
        window.setTimeout(() => {
          camRef.current.moved = false
        }, 40)
      }
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const cam = camRef.current
      const dx = e.shiftKey && e.deltaX === 0 ? e.deltaY : e.deltaX
      const dy = e.shiftKey && e.deltaX === 0 ? 0 : e.deltaY
      cam.ox += dx * 0.9
      cam.oy += dy * 0.9
      cam.vx = dx * 0.28
      cam.vy = dy * 0.28
      layout()
      wake()
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
      const cam = camRef.current
      const step = 180
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        cam.vx = 18
        wake()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        cam.vx = -18
        wake()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        cam.vy = 16
        wake()
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        cam.vy = -16
        wake()
      } else if (e.key === 'Home') {
        cam.initialized = false
        measure()
        layout()
      }
      void step
    }

    const onResize = () => {
      measure()
      layout()
    }

    measure()
    layout()

    wall.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    wall.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      wall.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      wall.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [accessible, evaluateCursorMode, grid])

  return (
    <section className={`wcanvas${accessible ? ' is-accessible' : ''}`} aria-label={heading}>
      <h1 className="wc-sr">{heading}</h1>

      {/* Fixed top-left circular back button */}
      <SmartLink href="/" className="wc-back" aria-label="Back to home">
        <ChevronLeft />
      </SmartLink>

      {/* Infinite staggered canvas (desktop/mobile normal mode) */}
      {accessible ? (
        <div className="wc-access-grid">
          {items.map((p) => (
            <SmartLink key={p.id} href={`/projects/${p.slug}`} className="wc-access-card">
              <div className="wc-tile-art">
                <div className="wc-art-frame" style={{ ['--ar' as string]: String(p.aspectRatio) }}>
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.imageAlt} loading="lazy" decoding="async" />
                  ) : (
                    <div className="wc-art-mini">
                      <FeaturedWorkArt slug={p.slug} title={p.title} practice={p.practice} status={p.status} />
                    </div>
                  )}
                </div>
              </div>
              <div className="wc-access-cap">
                <b>{p.title}</b>
                {p.practice && <span>{p.practice}</span>}
              </div>
            </SmartLink>
          ))}
        </div>
      ) : (
        <div
          className="wc-wall"
          ref={wallRef}
          role="region"
          aria-label="Project gallery: drag, scroll, or use the arrow keys to explore; click a project to open its case study"
        >
          {grid.tiles.map((t, i) => (
            <div
              key={t.key}
              className="wc-tile"
              ref={(el) => {
                tileRefs.current[i] = el
              }}
            >
              <SmartLink
                href={`/projects/${t.item.slug}`}
                className="wc-tile-link"
                draggable={false}
                aria-label={`${t.item.title}${t.item.practice ? ` — ${t.item.practice}` : ''}`}
                onClick={(e) => {
                  // Releasing a drag over a cover is not a click on it.
                  if (camRef.current.moved) e.preventDefault()
                }}
              >
                <div className="wc-tile-art">
                  <div className="wc-art-frame" style={{ ['--ar' as string]: String(t.item.aspectRatio) }}>
                    {t.item.imageUrl ? (
                      <img src={t.item.imageUrl} alt={t.item.imageAlt} draggable={false} loading="eager" decoding="async" />
                    ) : (
                      <div className="wc-art-mini">
                        <FeaturedWorkArt slug={t.item.slug} title={t.item.title} practice={t.item.practice} status={t.item.status} />
                      </div>
                    )}
                  </div>
                </div>
                <span className="wc-tile-cap">
                  <b>{t.item.title}</b>
                  {t.item.practice && <span>{t.item.practice}</span>}
                </span>
              </SmartLink>
            </div>
          ))}
        </div>
      )}

      {/* Round DRAG cursor at the edges and while dragging */}
      <div className="wc-cursor" ref={cursorRef} data-mode="hidden" aria-hidden="true">
        <span className="wc-cursor-round">
          <DragArrow className="is-left" d="M13 8H3M7 4L3 8l4 4" />
          <span>Scroll</span>
          <DragArrow className="is-right" d="M3 8h10M9 4l4 4-4 4" />
          <DragArrow className="is-bottom" d="M8 3v10M4 9l4 4 4-4" />
        </span>
      </div>
    </section>
  )
}
