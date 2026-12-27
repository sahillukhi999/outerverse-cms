'use client'
import React, { useEffect, useRef } from 'react'
import { ArrowUpRight, SmartLink } from '../ui'
import type { BlockOf } from './types'

type Props = {
  block: BlockOf<'heroRing'>
  button?: { label?: string | null; url?: string | null }
}

/** Cuts text into `n` lines of similar length without breaking words. */
function balance(text: string, n: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let left = words
  for (let k = n; k > 1 && left.length > 1; k--) {
    const goal = left.join(' ').length / k
    let take = 1
    while (take < left.length - (k - 1) && left.slice(0, take + 1).join(' ').length <= goal + 2) take++
    lines.push(left.slice(0, take).join(' '))
    left = left.slice(take)
  }
  return [...lines, left.join(' ')]
}

/** Three rows: one per sentence when the heading has three, otherwise three even ones. */
function toRows(heading: string): string[] {
  const parts = heading.split(/\n|(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean)
  return parts.length === 3 ? parts : balance(heading.trim().replace(/\s+/g, ' '), 3)
}

/** Block positions inside the window: left, top, width, height in %. It rebuilds itself from a website to a dashboard to a chat. */
const SCREENS = [
  [[0, 0, 100, 15], [0, 24, 56, 38], [61, 24, 39, 38], [0, 71, 30, 29], [35, 71, 30, 29], [70, 71, 30, 29]],
  [[0, 0, 17, 100], [23, 42, 48, 58], [77, 0, 23, 63], [23, 0, 21, 33], [50, 0, 21, 33], [77, 72, 23, 28]],
  [[38, 0, 62, 21], [0, 30, 70, 32], [0, 0, 28, 21], [78, 30, 22, 32], [0, 71, 44, 29], [52, 71, 48, 29]],
]
const TAIL = 7

export function HeroLine({ block, button }: Props) {
  const rootRef = useRef<HTMLElement>(null)
  const rows = toRows(block.heading || '')
  // The longest line sets the type size, so a new heading typed in the CMS still fits.
  const stacked = rows.flatMap((r) => balance(r, 2))
  const long = Math.max(20, ...rows.map((r, i) => (i < 2 ? r.length + 6 : r.length)))
  const longStacked = Math.max(10, ...stacked.map((r) => r.length))
  let n = 0

  useEffect(() => {
    const root = rootRef.current!
    const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!
    const board = $<HTMLElement>('.hx-board'), svg = $<SVGSVGElement>('.hx-svg')
    const main = $<SVGPathElement>('.hx-main'), wave = $<SVGPathElement>('.hx-wave')
    const win = $<HTMLElement>('.hx-win'), bot = $<HTMLElement>('.hx-bot'), eyes = $<HTMLElement>('.hx-eyes')
    const btn = $<HTMLElement>('.hx-cta')
    const blocks = [...root.querySelectorAll<HTMLElement>('.hx-win i')], sparks = [...root.querySelectorAll<HTMLElement>('.hx-spark')]
    const rowEls = [...root.querySelectorAll<HTMLElement>('.hx-row')]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches

    const step = 4
    let pts = new Float32Array(0), len = 0, stroke = 16
    let wv = { from: 0, to: 0, y: 0, amp: 0 }
    let marks = { win: 0, bot: 0 }
    let screen = 0, visible = true, raf = 0, last = 0, dist = -200, kick = 0
    let look = { x: 0, y: 0 }, cursor: { x: number; y: number; at: number } | null = null, botAt = { x: 0, y: 0 }

    const show = (k: number) => {
      screen = k % SCREENS.length
      blocks.forEach((b, i) => {
        const [l, t, w, h] = SCREENS[screen][i]
        b.style.cssText = `left:${l}%;top:${t}%;width:${w}%;height:${h}%;transition-delay:${i * 45}ms`
      })
    }

    const waveY = (x: number, t: number) => {
      const span = wv.to - wv.from, p = (x - wv.from) / span
      if (p <= 0 || p >= 1) return wv.y
      const u = Math.abs(span) * p, env = Math.sin(Math.PI * p) ** 1.4
      const beat = 0.62 + 0.38 * Math.sin(u * 0.013 - t * 1.7)
      return wv.y + Math.sin(u * ((Math.PI * 2) / (stroke * 4.6)) - t * 4.2) * env * beat * wv.amp * (0.78 + kick * 0.5)
    }
    const drawWave = (t: number) => {
      const dir = Math.sign(wv.to - wv.from), total = Math.abs(wv.to - wv.from)
      let d = `M${wv.from - dir * 3} ${wv.y}`
      for (let u = 0; u <= total; u += 5) d += `L${(wv.from + dir * u).toFixed(1)} ${waveY(wv.from + dir * u, t).toFixed(1)}`
      wave.setAttribute('d', d + `L${wv.to} ${wv.y}`)
    }

    /** Measures the headline and routes the line around it. */
    const route = () => {
      const W = board.clientWidth, css = getComputedStyle(root)
      const box = board.getBoundingClientRect()
      const stackedNow = matchMedia('(max-aspect-ratio: 1/1)').matches
      const P = rowEls[0].offsetHeight / (stackedNow ? rowEls[0].querySelectorAll('.hx-part').length : 1)
      const fs = parseFloat(getComputedStyle(rowEls[0]).fontSize)
      const top = box.top - root.getBoundingClientRect().top
      stroke = fs * parseFloat(css.getPropertyValue('--weight'))
      const s = stroke / 2, R = Math.min(P * 0.3, fs * 0.42), L = s, E = W - s, cx = W / 2
      const parts = [...root.querySelectorAll<HTMLElement>('.hx-part')].map((p) => {
        const w = [...p.querySelectorAll<HTMLElement>('.hero-word')].map((x) => x.getBoundingClientRect())
        return { l: w[0].left - box.left, r: w[w.length - 1].right - box.left }
      })
      const arc = (x: number, y: number, sweep: 0 | 1) => `A${R} ${R} 0 0 ${sweep} ${x} ${y}`
      const place = (el: HTMLElement, l: number, t: number, r: number, b: number, min: number) => {
        el.hidden = r - l < min
        el.style.cssText = `left:${l - s}px;top:${t - s}px;width:${r - l + stroke}px;height:${b - t + stroke}px;border-width:${stroke}px;--r:${R + s}px`
      }
      const start = `M${cx} ${-top - 20}V${-R}${arc(cx + R, 0, 0)}H${E - R}${arc(E, R, 1)}`
      const gap = fs * 0.3
      const endY = btn.offsetTop
      let d: string

      if (stackedNow) {
        const y2 = P * 2, y4 = P * 4, y6 = endY
        place(win, Math.max(parts[0].r, parts[1].r) + gap + s, 0, E, y2, fs * 0.7)
        if (win.hidden) place(win, parts[0].r + gap + s, 0, E, P, fs * 0.7)
        place(bot, L, y2, parts[2].l - gap - s, P * 3, fs * 0.7)
        d = `${start}V${y2 - R}${arc(E - R, y2, 1)}H${L + R}${arc(L, y2 + R, 0)}V${y4 - R}${arc(L + R, y4, 0)}H${E - R}${arc(E, y4 + R, 1)}V${y6 - R}${arc(E - R, y6, 1)}`
        wv = { from: E - R, to: btn.offsetWidth - 4, y: y6, amp: Math.min(P * 0.24, 26) }
      } else {
        const gate = root.querySelector<HTMLElement>('.hx-gate')
        const gx = gate ? gate.getBoundingClientRect().left - box.left + gate.offsetWidth / 2 : W * 0.3
        place(win, parts[1].r + gap + s, 0, E, P, fs * 0.9)
        place(bot, L, P, parts[2].l - gap - s, P * 2, fs * 0.9)
        d = `${start}V${P - R}${arc(E - R, P, 1)}H${L + R}${arc(L, P + R, 0)}V${P * 2 - R}${arc(L + R, P * 2, 0)}H${gx - R}${arc(gx, P * 2 + R, 1)}V${endY - R}${arc(gx + R, endY, 0)}`
        wv = { from: gx + R, to: W - btn.offsetWidth + 4, y: endY, amp: Math.min(P * 0.2, 34) }
      }
      main.setAttribute('d', d)
      svg.style.setProperty('--s', stroke + 'px')
      sparks.forEach((el, i) => { const z = stroke * (0.42 - i * 0.03); el.style.width = el.style.height = z + 'px'; el.style.margin = `${-z / 2}px` })

      // Positions along the line are worked out once, so moving the light along it later costs nothing.
      len = main.getTotalLength()
      const count = Math.ceil(len / step) + 1
      pts = new Float32Array(count * 2)
      const winX = parseFloat(win.style.left), botY = stackedNow ? P * 2 : P
      marks = { win: 0, bot: 0 }
      for (let i = 0; i < count; i++) {
        const p = main.getPointAtLength(Math.min(len, i * step))
        pts[i * 2] = p.x; pts[i * 2 + 1] = p.y
        if (!marks.win && p.y >= -1 && p.x > winX) marks.win = i * step
        if (!marks.bot && p.x <= L + 1 && p.y > botY) marks.bot = i * step
      }
      botAt = { x: bot.offsetLeft + bot.offsetWidth / 2, y: bot.offsetTop + bot.offsetHeight / 2 }
      drawWave(0)
      root.classList.add('ready')
    }

    const at = (u: number, t: number): [number, number] | null => {
      if (u < 0) return null
      if (u < len) {
        const f = u / step, k = Math.min(pts.length / 2 - 2, Math.floor(f)), m = Math.min(1, f - k), i = k * 2
        return [pts[i] + (pts[i + 2] - pts[i]) * m, pts[i + 1] + (pts[i + 3] - pts[i + 1]) * m]
      }
      const w = Math.abs(wv.to - wv.from), over = u - len
      if (over > w) return null
      const x = wv.from + Math.sign(wv.to - wv.from) * over
      return [x, waveY(x, t)]
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000), t = now / 1000
      last = now
      const before = dist, end = len + Math.abs(wv.to - wv.from)
      dist += dt * Math.max(420, end / 6.5)
      const passed = (m: number) => before < m && dist >= m
      if (passed(marks.win)) show(screen + 1)
      if (passed(marks.bot)) { bot.classList.remove('hop'); void bot.offsetWidth; bot.classList.add('hop') }
      if (passed(end)) { btn.classList.remove('hit'); void btn.offsetWidth; btn.classList.add('hit') }
      if (dist > end + 700) dist = -100
      kick += ((dist > len - 60 && dist < end ? 1 : 0) - kick) * Math.min(1, dt * 4)
      drawWave(t)

      let head: [number, number] | null = null
      sparks.forEach((el, i) => {
        const p = at(dist - i * stroke * 0.42, t)
        if (!i) head = p
        el.style.opacity = p ? String(1 - i / TAIL) : '0'
        if (p) el.style.transform = `translate3d(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px,0)`
      })

      // The agent watches the cursor; left alone, it follows the light.
      const target: [number, number] | null = cursor && now - cursor.at < 2500 ? [cursor.x, cursor.y] : head
      let lx = 0, ly = 0
      if (target) { const dx = target[0] - botAt.x, dy = target[1] - botAt.y, m = Math.hypot(dx, dy) || 1, k = Math.min(1, m / 160); lx = (dx / m) * k; ly = (dy / m) * k }
      look = { x: look.x + (lx - look.x) * Math.min(1, dt * 9), y: look.y + (ly - look.y) * Math.min(1, dt * 9) }
      eyes.style.transform = `translate3d(${(look.x * bot.offsetWidth * 0.17).toFixed(1)}px,${(look.y * bot.offsetHeight * 0.15).toFixed(1)}px,0)`
    }

    const play = () => {
      cancelAnimationFrame(raf)
      if (still || !visible || document.hidden || !document.body.classList.contains('loaded')) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const b = board.getBoundingClientRect()
      cursor = { x: e.clientX - b.left, y: e.clientY - b.top, at: performance.now() }
    }

    show(0)
    route()
    const ro = new ResizeObserver(route)
    ro.observe(board); ro.observe(btn)
    document.fonts?.ready.then(route)
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; play() })
    io.observe(board)
    addEventListener('site:loaded', play)
    document.addEventListener('visibilitychange', play)
    root.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      removeEventListener('site:loaded', play); document.removeEventListener('visibilitychange', play)
      root.removeEventListener('pointermove', onMove)
    }
  }, [block.heading])

  return (
    <section className="hx" ref={rootRef} style={{ '--long': long, '--long-s': longStacked } as React.CSSProperties}>
      <div className="hx-screen">
        <div className="wrap">
          <div className="hx-board">
            <svg className="hx-svg" aria-hidden="true">
              <path className="hx-main" pathLength={1} />
              <path className="hx-wave" />
            </svg>
            <div className="hx-win" aria-hidden="true"><div>{SCREENS[0].map((_, i) => <i key={i} />)}</div></div>
            <div className="hx-bot" aria-hidden="true"><div className="hx-eyes"><i /><i /></div></div>
            {Array.from({ length: TAIL }, (_, i) => <span key={i} className="hx-spark" aria-hidden="true" />)}

            <h1>
              {rows.map((row, r) => {
                let w = 0
                return (
                  <React.Fragment key={r}>
                    {r > 0 && ' '}
                    <span className="hx-row">
                      {balance(row, 2).map((part, p) => (
                        <React.Fragment key={p}>
                          {p > 0 && ' '}
                          <span className="hx-part">
                            {part.split(' ').map((word, k) => (
                              <React.Fragment key={k}>
                                {/* the line passes through the last row between its first two words */}
                                {w++ > 0 && (r === 2 && w === 2 ? <span className="hx-gate"> </span> : k > 0 && ' ')}
                                <span className="hero-word"><span style={{ '--i': n++ } as React.CSSProperties}>{word}</span></span>
                              </React.Fragment>
                            ))}
                          </span>
                        </React.Fragment>
                      ))}
                    </span>
                  </React.Fragment>
                )
              })}
            </h1>

            <div className="hx-cta">
              {button?.label && (
                <SmartLink href={button.url} className="btn btn-o">
                  {button.label} <ArrowUpRight />
                </SmartLink>
              )}
            </div>
          </div>
          {block.subheading && <p className="hx-sub">{block.subheading}</p>}
        </div>
      </div>

      {!!block.stats?.length && (
        <div className="wrap">
          <div className="stats" data-stats>
            {block.stats.map((s, i) => (
              <div className="stat" key={i}>
                <b>
                  <span data-count={s.value}>{s.value}</span>
                  {s.suffix && <sup>{s.suffix}</sup>}
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
