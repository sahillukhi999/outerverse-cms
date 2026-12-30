'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { localTime, type LocalTime } from '@/lib/localTime'
import { SmartLink } from './ui'

type Props = {
  siteName: string
  logoUrl?: string
  nav: { label: string; url: string }[]
  button?: { label?: string | null; url?: string | null }
  email?: string | null
  projectCount: number
}

const CLOSED = { w: 204, h: 40 }
/** Height at the top of a page, where the notch rests wide enough to show the page links. */
const BAR_H = 44
const BAR_MIN_SCREEN = 641
const PANEL_MAX = 540
/** The two curved shoulders (19px each) sit outside the panel. */
const SHOULDERS = 38
const CLOSE_DELAY = 240

/** Hover opens and closes the notch on desktop only. On tablets and phones it is tap to open, and stays open until closed. */
const hoverDriven = (e: React.PointerEvent) =>
  e.pointerType === 'mouse' && matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1025px)').matches

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Notch outline: flares out of the top edge, then rounds in at the bottom. Radii grow as it opens. */
function notchPath(w: number, h: number, open: number) {
  const s = lerp(6, 19, open)
  const r = Math.min(lerp(14, 24, open), h - s)
  const p = [
    `M0 0Q${s} 0 ${s} ${s}`,
    `L${s} ${h - r}Q${s} ${h} ${s + r} ${h}`,
    `L${w - s - r} ${h}Q${w - s} ${h} ${w - s} ${h - r}`,
    `L${w - s} ${s}Q${w - s} 0 ${w} 0Z`,
  ]
  return p.join('')
}

/** Whether the page behind the notch is dark there, so the notch can switch to white. */
function darkBehind(root: HTMLElement) {
  for (const el of document.elementsFromPoint(innerWidth / 2, CLOSED.h / 2)) {
    if (root.contains(el) || el.closest('#loader')) continue
    const [r, g, b, a = 1] = (getComputedStyle(el).backgroundColor.match(/[\d.]+/g) || []).map(Number)
    if (a > 0.5) return 0.299 * r + 0.587 * g + 0.114 * b < 90
  }
  return false
}

/** The visitor's own local time. Empty until mounted, because the server cannot know their time zone. */
function useLocalTime() {
  const [now, setNow] = useState<LocalTime>({ time: '', zone: '', place: '' })
  useEffect(() => {
    const tick = () => {
      const next = localTime()
      setNow((cur) => (cur.time === next.time && cur.zone === next.zone && cur.place === next.place ? cur : next))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

const Icon = ({ d }: { d: string }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

/** Site-wide navigation: a notch at the top centre that springs open on hover, tap or keyboard focus. */
export function Header({ siteName, logoUrl, nav, button, email, projectCount }: Props) {
  const [open, setOpen] = useState(false)
  const [wide, setWide] = useState(false)
  const [dark, setDark] = useState(false)
  const [copied, setCopied] = useState(false)
  const { time, zone, place } = useLocalTime()
  const pathname = usePathname()

  const rootRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const mainRef = useRef<HTMLDivElement>(null)
  const tapRef = useRef<HTMLButtonElement>(null)
  const openRef = useRef(false)
  const wideRef = useRef(false)
  const pressedOpen = useRef(false)
  const wakeRef = useRef<() => void>(() => {})
  const closeTimer = useRef(0)
  const copyTimer = useRef(0)
  const ignoreFocus = useRef(false)

  // Section links like #team only exist on the homepage, so point them there from other pages.
  const fix = (u?: string | null) => (u && u.startsWith('#') && pathname !== '/' ? `/${u}` : u || '#')
  const isCurrent = (u: string) => u !== '/' && u.startsWith('/') && (pathname === u || pathname.startsWith(`${u}/`))

  const show = useCallback((next: boolean) => {
    clearTimeout(closeTimer.current)
    openRef.current = next
    setOpen(next)
    wakeRef.current()
  }, [])
  const closeSoon = useCallback(() => {
    clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => show(false), CLOSE_DELAY)
  }, [show])
  /** Close from inside the panel, handing keyboard focus back to the notch without reopening it. */
  const collapse = () => {
    if (!wideRef.current && rootRef.current?.contains(document.activeElement)) {
      ignoreFocus.current = true
      tapRef.current?.focus({ preventScroll: true })
      ignoreFocus.current = false
    }
    show(false)
  }

  // Close the panel when the route changes.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => show(false), [pathname, show])

  // At the top of a page the notch rests wide, with the page links showing; it shrinks to a "Menu" button on scroll.
  useEffect(() => {
    let timer = 0, ready = false
    const update = () => {
      timer = 0
      if (rootRef.current) setDark(darkBehind(rootRef.current))
      const next = ready && scrollY < 60 && innerWidth >= BAR_MIN_SCREEN
      if (next === wideRef.current) return
      wideRef.current = next
      setWide(next)
      wakeRef.current()
    }
    const queue = () => { timer ||= window.setTimeout(update, 90) }
    // Widens just after it has dropped into view, so visitors see it unfold.
    let intro = 0
    const start = () => {
      clearTimeout(intro)
      intro = window.setTimeout(() => { ready = true; update() }, document.body.classList.contains('no-loader') ? 500 : 2000)
    }
    queue()
    if (document.body.classList.contains('loaded')) start()
    addEventListener('site:loaded', start)
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => {
      clearTimeout(timer)
      clearTimeout(intro)
      removeEventListener('site:loaded', start)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
    }
  }, [])

  // A new page may start on a different background.
  useEffect(() => {
    const check = () => { if (rootRef.current) setDark(darkBehind(rootRef.current)) }
    const ids = [60, 700].map((ms) => window.setTimeout(check, ms))
    return () => ids.forEach(clearTimeout)
  }, [pathname])

  // Two springs, one for width and one for height, drive the size, outline and fades together.
  useEffect(() => {
    const root = rootRef.current, path = pathRef.current, panel = panelRef.current
    if (!root || !path || !panel) return
    const svg = path.ownerSVGElement!
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const omega = (2 * Math.PI) / 0.42
    const damping = 0.78
    const width = { x: 0, v: 0 }, height = { x: 0, v: 0 }
    let raf = 0, last = 0
    let full = { w: PANEL_MAX + SHOULDERS, h: 166 }

    const draw = () => {
      const x = width.x, y = height.x
      const w = lerp(CLOSED.w, full.w, x), h = lerp(lerp(CLOSED.h, BAR_H, x), full.h, y)
      root.style.width = `${w.toFixed(2)}px`
      root.style.height = `${h.toFixed(2)}px`
      svg.setAttribute('viewBox', `0 0 ${w.toFixed(2)} ${h.toFixed(2)}`)
      path.setAttribute('d', notchPath(w, h, Math.max(0, x * 0.4, y)))
      // Content only appears once there is room for it; the closed label leaves first.
      const ease = (u: number) => { const k = Math.max(0, Math.min(1, (u - 0.55) / 0.4)); return k * k * (3 - 2 * k) }
      const fade = ease(x)
      panel.style.opacity = fade.toFixed(3)
      panel.style.filter = fade < 1 ? `blur(${((1 - fade) * 6).toFixed(2)}px)` : ''
      panel.style.transform = `translateX(-50%) scale(${(0.94 + 0.06 * fade).toFixed(4)})`
      if (mainRef.current) mainRef.current.style.opacity = ease(y).toFixed(3)
      if (tapRef.current) tapRef.current.style.opacity = Math.max(0, Math.min(1, 1 - x / 0.3)).toFixed(3)
    }
    const step = (now: number) => {
      const goals: [typeof width, number][] = [[width, openRef.current || wideRef.current ? 1 : 0], [height, openRef.current ? 1 : 0]]
      let dt = Math.min(0.1, last ? (now - last) / 1000 : 1 / 60)
      last = now
      for (; dt > 0; dt -= 1 / 240) {
        const t = Math.min(dt, 1 / 240)
        for (const [s, target] of goals) {
          s.v += (omega * omega * (target - s.x) - 2 * damping * omega * s.v) * t
          s.x += s.v * t
        }
      }
      const settled = still.matches || goals.every(([s, target]) => Math.abs(target - s.x) < 0.001 && Math.abs(s.v) < 0.01)
      if (settled) for (const [s, target] of goals) { s.x = target; s.v = 0 }
      draw()
      raf = settled ? 0 : requestAnimationFrame(step)
      if (settled) last = 0
    }
    const wake = () => { raf ||= requestAnimationFrame(step) }
    const measure = () => {
      const w = Math.min(PANEL_MAX, document.documentElement.clientWidth - 16 - SHOULDERS)
      panel.style.width = `${w}px`
      full = { w: w + SHOULDERS, h: panel.offsetHeight }
      wake()
    }
    const onOutside = (e: PointerEvent) => {
      if (openRef.current && !root.contains(e.target as Node)) show(false)
    }

    wakeRef.current = wake
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(panel)
    addEventListener('resize', measure)
    addEventListener('pointerdown', onOutside)
    return () => {
      cancelAnimationFrame(raf)
      wakeRef.current = () => {}
      ro.disconnect()
      removeEventListener('resize', measure)
      removeEventListener('pointerdown', onOutside)
      clearTimeout(closeTimer.current)
      clearTimeout(copyTimer.current)
    }
  }, [show])

  const copyEmail = async () => {
    if (!email) return
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      location.href = `mailto:${email}`
      return
    }
    setCopied(true)
    clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <header
      id="hdr"
      ref={rootRef}
      className={[open && 'open', wide && 'wide', dark && 'on-dark'].filter(Boolean).join(' ') || undefined}
      onPointerDownCapture={() => { pressedOpen.current = openRef.current }}
      onPointerEnter={(e) => { if (hoverDriven(e)) show(true) }}
      onPointerLeave={(e) => { if (hoverDriven(e)) closeSoon() }}
      onFocus={() => { if (!ignoreFocus.current) show(true) }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) closeSoon() }}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) collapse() }}
    >
      <svg className="nt-shape" viewBox={`0 0 ${CLOSED.w} ${CLOSED.h}`} preserveAspectRatio="none" aria-hidden="true">
        <path ref={pathRef} d={notchPath(CLOSED.w, CLOSED.h, 0)} />
      </svg>

      <button ref={tapRef} type="button" className="nt-tap" aria-expanded={open} aria-controls="nt-panel" inert={wide && !open} onClick={() => show(true)}>
        <span className="nt-tap-name">{siteName}</span>
        <span className="nt-tap-menu">Menu <i aria-hidden="true" /></span>
      </button>

      <div id="nt-panel" ref={panelRef} className="nt-panel" inert={!open && !wide}>
        <div className="nt-top">
          <SmartLink href="/" className="nt-tab nt-brand" aria-label={`${siteName} home`} aria-current={pathname === '/' ? 'page' : undefined}>
            {logoUrl && <img src={logoUrl} alt="" />}
            {siteName}
          </SmartLink>
          <nav className="nt-links" aria-label="Primary">
            {nav.map((n, i) => (
              <SmartLink key={i} href={fix(n.url)} className="nt-tab" aria-current={isCurrent(n.url) ? 'page' : undefined} onClick={() => show(false)}>
                {n.label}
              </SmartLink>
            ))}
          </nav>
          <button type="button" className="nt-shut" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
            // Focus opens the notch before the click lands, so go by how it was when pressed.
            onClick={(e) => (e.detail && !pressedOpen.current ? show(true) : collapse())}>
            <Icon d="M6 9l6 6 6-6" />
          </button>
        </div>

        <div className="nt-main" ref={mainRef} inert={!open}>
          <div className="nt-clock">
            <p className="nt-time"><time>{time || '--:--'}</time><small>{zone}</small></p>
            <p className="nt-where">{place ? `Your local time, ${place}` : 'Your local time'}</p>
          </div>
          <div className="nt-pills">
            {button?.label && (
              <SmartLink href={fix(button.url)} className="nt-pill nt-go" onClick={() => show(false)}>
                <Icon d="M21 3 3 10.6l7.4 3 3 7.4L21 3zM10.4 13.6 21 3" />
                {button.label}
              </SmartLink>
            )}
            {email && (
              <button type="button" className="nt-pill" onClick={copyEmail}>
                <Icon d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" />
                <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
