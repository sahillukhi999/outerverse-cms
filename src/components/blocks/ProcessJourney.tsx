'use client'

import { useEffect, useRef } from 'react'

/* One drawing, 1160 units wide, cut into four panels (281 wide, 12 apart). Each panel shows its own slice,
   so the line runs from the first to the last as if it passed behind the gaps. */
const COL = 281
const PITCH = 293
const FLOOR = 440
/** Where each panel starts: every step stands higher than the one before. */
const TOPS = [180, 120, 60, 0]
const PLANET = { x: 1020, y: 200, r: 56 }
const ORBIT = { rx: 112, ry: 34, tilt: -24 }
const LAP = 5.5
/** Pixels scrolled for each pixel the row slides. */
const SLIDE = 1.5
const STACKED = '(max-width: 999px)'
/** Phones: how far along the row the craft leaves each panel, held in place and when swiped. */
const LEAVE = [0.13, 0.49, 0.84, 1]
const LEAVE_SWIPED = [0.01, 0.34, 0.67, 1]
/** Phones: the panels stand side by side. Must match the media query in styles.css. */
const ROW = '(max-width: 767px)'

const n = (v: number) => v.toFixed(1)

/** A loose knot of loops: the idea before anyone has sorted it out. It leaves flat along the ground line. */
function tangle() {
  const p: [number, number][] = []
  const steps = 104
  for (let i = 0; i <= steps; i++) {
    const u = i / steps
    const v = 1 - u
    const a = Math.PI / 2 + v * Math.PI * 2 * 6.4
    const rx = 76 - 38 * u + 20 * Math.sin(u * 17) * v
    const ry = 40 + 20 * v + 20 * Math.sin(u * 12 + 1) * v
    p.push([
      132 + 58 * u + 22 * Math.sin(u * 11) * v + rx * Math.cos(a),
      288 + 22 * u + 12 * Math.sin(u * 8) * v + ry * Math.sin(a),
    ])
  }
  let d = `M${n(p[0][0])} ${n(p[0][1])}`
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]]
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`
  }
  return d
}

/** A screen drawn as a plan: frame, header, two columns. */
const PLAN = 'L330 350V182H537V350H330V222H537V350H440V222V350H586'

/** Three storeys, built from the ground up, then a roof. */
function tower() {
  const w = 58
  const s = w / 2
  let d = 'L726 350'
  for (let k = 0; k < 3; k++) {
    const y = 350 - k * 62
    d += `L${726 + w} ${y - s}V${y - s - 62}L726 ${y - 62}V${y}L${726 - w} ${y - s}V${y - s - 62}L726 ${y - 62}`
  }
  const t = 350 - 3 * 62
  return `${d}L${726 - w} ${t - s}L726 ${t - w}L${726 + w} ${t - s}L726 ${t}V350`
}

/** Point and direction on the orbit, for an angle in degrees. */
function onOrbit(deg: number) {
  const a = (deg * Math.PI) / 180
  const t = (ORBIT.tilt * Math.PI) / 180
  const x = ORBIT.rx * Math.cos(a)
  const y = ORBIT.ry * Math.sin(a)
  return [PLANET.x + x * Math.cos(t) - y * Math.sin(t), PLANET.y + x * Math.sin(t) + y * Math.cos(t)]
}
const [ax, ay] = onOrbit(100)
const [bx, by] = onOrbit(280)
const arc = `A${ORBIT.rx} ${ORBIT.ry} ${ORBIT.tilt} 0 0`
const LAUNCH = `H890C950 350 ${n(ax - 65)} ${n(ay + 25)} ${n(ax)} ${n(ay)}`
const ROUTE = `${tangle()}${PLAN}${tower()}${LAUNCH}`
const JOURNEY = `${ROUTE}${arc} ${n(bx)} ${n(by)}${arc} ${n(ax)} ${n(ay)}`

/** Draws one panel's slice. The motion is run for all of them together by JourneyMotion. */
export function JourneyArt({ index }: { index: number }) {
  if (index > 3) return null
  const x = index * PITCH
  const y = TOPS[index]
  const last = index === 3
  return (
    <div className="pj-art" aria-hidden="true">
      <svg viewBox={`${x} ${y} ${COL} ${FLOOR - y}`} fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path className="pj-line" d={JOURNEY} />
        {last && (
          <>
            <circle className="pj-planet" cx={PLANET.x} cy={PLANET.y} r={PLANET.r} />
            <clipPath id="pj-front">
              <rect x={PLANET.x - 200} y={PLANET.y} width="400" height="300" transform={`rotate(${ORBIT.tilt} ${PLANET.x} ${PLANET.y})`} />
            </clipPath>
            <g clipPath="url(#pj-front)"><path className="pj-line" d={JOURNEY} /></g>
          </>
        )}
        <path className="pj-craft" d="M13 0L-9 8.5L-4.5 0L-9 -8.5Z" visibility="hidden" />
      </svg>
    </div>
  )
}

/** Draws the line as the section scrolls in, then keeps one craft flying the whole route.
    On phones it also holds the section still while scrolling slides the row sideways, and the craft
    follows the scroll, so it leaves one card and enters the next as they pass. */
export function JourneyMotion() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const list = ref.current?.parentElement?.querySelector<HTMLElement>('.pj-list')
    if (!list || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const panels = [...list.querySelectorAll<HTMLElement>('.pj-step')]
      .map((el) => ({ el, lines: [...el.querySelectorAll<SVGPathElement>('.pj-line')], craft: el.querySelector<SVGPathElement>('.pj-craft')! }))
      .filter((p) => p.lines.length)
    const path = panels[0]?.lines[0]
    if (!path) return

    const total = path.getTotalLength()
    // Where the line enters each panel, and where the orbit begins.
    const cuts = [0]
    for (let l = 0; l <= total; l += 4) {
      const p = path.getPointAtLength(l)
      if (cuts.length < 4 && p.x >= cuts.length * PITCH - 6) cuts.push(l)
    }
    const h = ((ORBIT.rx - ORBIT.ry) / (ORBIT.rx + ORBIT.ry)) ** 2
    const lapLen = Math.PI * (ORBIT.rx + ORBIT.ry) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)))
    const orbit = total - lapLen
    const ends = [cuts[1], cuts[2], cuts[3], total]
    const mq = matchMedia(STACKED)
    const rowMq = matchMedia(ROW)

    const stage = list.parentElement!
    const track = stage.parentElement!
    // How far the row slides, and where the stage is held.
    let travel = 0
    let hold = 0
    let pinned = false
    const measure = () => {
      if (!rowMq.matches) {
        pinned = false
        stage.removeAttribute('data-pin')
        track.style.height = stage.style.top = list.style.transform = ''
        return
      }
      // The smallest the screen gets, so a phone's address bar coming and going changes nothing.
      const probe = document.createElement('div')
      probe.style.cssText = 'position:fixed;top:0;height:100svh;visibility:hidden'
      document.body.append(probe)
      const room = probe.offsetHeight
      probe.remove()
      const vw = document.documentElement.clientWidth
      const side = track.getBoundingClientRect().left
      const first = panels[0].el.offsetLeft
      const end = panels[panels.length - 1].el
      const width = end.offsetLeft + end.offsetWidth - first
      travel = Math.max(0, width - (vw - side * 2))
      const above = list.getBoundingClientRect().top - stage.getBoundingClientRect().top
      pinned = room - list.offsetHeight >= 52
      stage.toggleAttribute('data-pin', pinned)
      if (!pinned) {
        track.style.height = stage.style.top = list.style.transform = ''
        return
      }
      // Hold the heading too when it fits; otherwise it scrolls away and the cards fill the screen.
      const spare = room - stage.offsetHeight
      hold = spare >= 72 ? Math.min(88, spare - 16) : 40 - above
      stage.style.top = `${hold}px`
      track.style.height = `${stage.offsetHeight + travel * SLIDE}px`
    }
    /** Moves the row and returns how far along it is, 0 to 1. */
    const slide = () => {
      if (!pinned) return Math.min(1, Math.max(0, list.scrollLeft / (travel || 1)))
      const s = Math.min(1, Math.max(0, (hold - track.getBoundingClientRect().top) / (travel * SLIDE || 1)))
      list.style.transform = `translate3d(${n(-s * travel)}px,0,0)`
      return s
    }
    measure()
    const ro = new ResizeObserver(() => { measure(); slide() })
    ro.observe(list)

    const goal = panels.map(() => 0)
    const now = panels.map(() => 0)
    let flown = 0
    // Phones: where the craft is and how far the line is drawn, counted in panels; and how much of a lap is left.
    let pen = 0
    let drawn = 0
    let lap = 0
    let was = 0
    let back = false
    let raf = 0
    let last = 0

    const paint = (i: number, len: number) =>
      panels[i].lines.forEach((l) => { l.style.strokeDashoffset = String(total - len) })
    panels.forEach((p, i) => {
      p.lines.forEach((l) => { l.style.strokeDasharray = `${total} ${total}` })
      paint(i, 0)
    })

    const fly = (i: number, at: number | null, turn = 0) => {
      const c = panels[i].craft
      if (at === null || at < cuts[i] - 20 || at > ends[i] + 20) return void c.setAttribute('visibility', 'hidden')
      const a = path.getPointAtLength(Math.max(0, at - 2))
      const b = path.getPointAtLength(Math.min(total, at + 2))
      const x = (a.x + b.x) / 2
      const y = (a.y + b.y) / 2
      // On the far side of its orbit the craft passes behind the planet.
      const t = (ORBIT.tilt * Math.PI) / 180
      const far = -(x - PLANET.x) * Math.sin(t) + (y - PLANET.y) * Math.cos(t) < 0
      const behind = i === 3 && far && Math.hypot(x - PLANET.x, y - PLANET.y) < PLANET.r + 3
      c.setAttribute('visibility', behind ? 'hidden' : 'visible')
      c.setAttribute('transform', `translate(${n(x)} ${n(y)}) rotate(${n((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + turn)})`)
    }

    /** Length along the line for a place counted in panels. */
    const lengthAt = (p: number) => {
      const i = Math.min(panels.length - 1, Math.floor(p))
      return cuts[i] + (ends[i] - cuts[i]) * (p - i)
    }

    const flyRow = (dt: number, s: number) => {
      const count = panels.length
      // The first panel is mostly drawn as the section arrives; the rest follows the row.
      const seen = Math.min(1, Math.max(0, (innerHeight * 0.88 - list.getBoundingClientRect().top) / (innerHeight * 0.5)))
      const leave = pinned ? LEAVE : LEAVE_SWIPED
      let goal = 0.8 * seen + 0.2 * Math.min(1, s / leave[0])
      for (let i = 1; i < count; i++) goal += Math.min(1, Math.max(0, (s - leave[i - 1]) / (leave[i] - leave[i - 1])))
      pen += (goal - pen) * (1 - Math.exp(-dt * 10))
      if (Math.abs(goal - pen) < 0.002) pen = goal
      drawn = Math.max(drawn, pen)
      const line = drawn >= count ? total : lengthAt(drawn)
      // At the end it circles the planet; scrolling back, it finishes the lap on its way out.
      if (count === 4 && pen > 3.998) lap = (lap - dt / LAP + 1) % 1
      else lap = Math.max(0, lap - dt * 1.5)
      const at = lengthAt(pen) - lap * lapLen
      const moved = at - was
      was = at
      if (pen > 3.998) back = false
      else if (Math.abs(moved) > 0.2) back = moved < 0
      panels.forEach((_, i) => {
        paint(i, line)
        fly(i, pen > 0.002 ? at : null, back ? 180 : 0)
      })
    }

    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000)
      last = t
      raf = requestAnimationFrame(loop)
      const s = slide()
      if (rowMq.matches) return flyRow(dt, s)
      const vh = innerHeight
      const stacked = mq.matches
      const whole = (vh * 0.86 - list.getBoundingClientRect().top) / (vh * 0.62)
      panels.forEach((p, i) => {
        // Drawn once, it stays drawn.
        const g = stacked ? (vh * 0.88 - p.el.getBoundingClientRect().top) / (vh * 0.5) : whole
        goal[i] = Math.max(goal[i], Math.min(1, Math.max(0, g)))
        now[i] += (goal[i] - now[i]) * (1 - Math.exp(-dt * 4.5))
        if (goal[i] === 1 && now[i] > 0.998) now[i] = 1
        const from = stacked ? cuts[i] : 0
        const to = stacked ? ends[i] : total
        const len = from + (to - from) * now[i]
        paint(i, now[i] === 1 ? total : len)
        fly(i, now[i] > 0.002 && now[i] < 1 ? len : null)
      })
      if (now.some((v) => v < 1)) {
        flown = 0
        return
      }
      // One clock for every panel: two laps of the planet, then the whole route again.
      flown += dt
      const c = flown % (LAP * 2 + 15)
      const at = c < LAP * 2 ? orbit + ((c / LAP) % 1) * lapLen : (orbit * (c - LAP * 2)) / 15
      panels.forEach((_, i) => fly(i, at))
    }

    const io = new IntersectionObserver((entries) => {
      cancelAnimationFrame(raf)
      if (entries[entries.length - 1].isIntersecting) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    }, { rootMargin: '10% 0px' })
    // Not the list: sliding the row carries its box off screen, which would stop the motion halfway.
    io.observe(track)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [])

  return <span ref={ref} hidden />
}
