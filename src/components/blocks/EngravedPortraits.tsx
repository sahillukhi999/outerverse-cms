'use client'

import { useEffect, useRef } from 'react'

type Tone = { map: Float32Array; rows: number; cols: number }
type Frame = { w: number; h: number; dpr: number; step: number; x: number; y: number; size: number; phone: boolean }

const INK = '#171717'
const DX = 4
const MORPH = 1150

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t))
  return c * c * (3 - 2 * c)
}

/** Reads a photo as darkness, 0 to 1, for every point of every line. Edges fade out so the photo never shows as a box. */
function readTone(img: HTMLImageElement, f: Frame): Tone {
  const rows = Math.ceil(f.size / f.step)
  const cols = Math.ceil(f.size / DX) + 1
  const c = document.createElement('canvas')
  c.width = cols
  c.height = rows
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  const side = Math.min(img.naturalWidth, img.naturalHeight)
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, (img.naturalWidth - side) / 2, 0, side, side, 0, 0, cols, rows)
  const px = ctx.getImageData(0, 0, cols, rows).data
  const map = new Float32Array(rows * cols)
  for (let i = 0; i < map.length; i++) map[i] = (px[i * 4] * 0.299 + px[i * 4 + 1] * 0.587 + px[i * 4 + 2] * 0.114) / 255
  // Stretch the contrast, so a dim photo and a bright one draw with the same strength.
  const sorted = Float32Array.from(map).sort()
  const lo = sorted[Math.floor(sorted.length * 0.01)]
  const hi = Math.max(lo + 0.05, sorted[Math.floor(sorted.length * 0.98)])
  for (let r = 0; r < rows; r++) {
    const v = r / rows
    for (let k = 0; k < cols; k++) {
      const u = k / (cols - 1)
      const dark = 1 - Math.min(1, Math.max(0, (map[r * cols + k] - lo) / (hi - lo)))
      const edge = smooth(Math.min(u, 1 - u) / 0.24) * smooth(v / 0.12)
      map[r * cols + k] = Math.pow(dark, 1.35) * edge
    }
  }
  return { map, rows, cols }
}

/** Portraits engraved in horizontal lines. Changing `active` melts the lines out of one face and into the next. */
export function EngravedPortraits({ photos, active, onReady }: { photos: string[]; active: number; onReady: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const show = useRef<(i: number) => void>(() => {})
  const key = photos.join('|')

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    const stage = canvas?.parentElement
    if (!canvas || !ctx || !stage) return

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const imgs: (HTMLImageElement | null)[] = key.split('|').map(() => null)
    let f: Frame | null = null
    let tones: (Tone | null)[] = []
    let from = -1
    let to = -1
    let wanted = 0
    let began = 0
    let raf = 0
    let seen = false
    let dead = false
    let top = new Float32Array(0)
    let bot = new Float32Array(0)
    let odd = false
    const mouse = { x: 0, y: 0, on: 0, goal: 0 }

    const draw = (now: number) => {
      if (!f) return
      const { w, h, dpr, step, x: bx, y: by, size, phone } = f
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = INK
      const t = still ? 0 : now / 1000
      const a = tones[from]
      const b = tones[to]
      const pts = Math.ceil(w / DX) + 1
      if (top.length < pts) {
        top = new Float32Array(pts)
        bot = new Float32Array(pts)
      }
      const k0 = phone ? 0 : Math.max(0, Math.floor((bx - size * 0.05) / DX))
      const end = phone ? by + size : h
      const total = Math.ceil(end / step)
      const first = Math.round(by / step)
      const c0 = Math.round(bx / DX)
      for (let r = 0; r < total; r++) {
        const y0 = (r + 0.5) * step
        const row = r - first
        // Each line changes a little after the one above it.
        const p = still ? 1 : smooth(((now - began) / MORPH) * 1.7 - (r / total) * 0.7)
        const melt = Math.sin(p * Math.PI)
        const low = phone ? smooth((end - y0) / (size * 0.16)) : 1
        for (let k = k0; k < pts; k++) {
          const x = k * DX
          const c = k - c0
          const ta = a && row >= 0 && row < a.rows && c >= 0 && c < a.cols ? a.map[row * a.cols + c] : 0
          const tb = b && row >= 0 && row < b.rows && c >= 0 && c < b.cols ? b.map[row * b.cols + c] : 0
          const tone = ta + (tb - ta) * p
          let dy = -tone * step * 0.3 + Math.sin(x * 0.006 + r * 0.16 + t * 0.9) * 0.9
          if (melt > 0.002) dy += melt * Math.sin(x * 0.013 + r * 0.21 + t * 3.2) * step * 2.4
          if (mouse.on > 0.01) {
            const ex = x - mouse.x
            const ey = y0 - mouse.y
            const d2 = ex * ex + ey * ey
            if (d2 < 48400) dy += Math.sin(Math.sqrt(d2) * 0.055 - t * 5) * step * 1.1 * mouse.on * Math.exp(-d2 / 9000)
          }
          const reach = phone ? 1 : smooth((x - (bx - size * 0.05)) / (size * 0.3))
          const half = (0.45 + tone * (step * 0.47 - 0.45)) * reach * low
          top[k] = y0 + dy - half
          bot[k] = y0 + dy + half
        }
        ctx.beginPath()
        ctx.moveTo(k0 * DX, top[k0])
        for (let k = k0 + 1; k < pts; k++) ctx.lineTo(k * DX, top[k])
        for (let k = pts - 1; k >= k0; k--) ctx.lineTo(k * DX, bot[k])
        ctx.fill()
      }
    }

    const loop = (now: number) => {
      mouse.on += (mouse.goal - mouse.on) * 0.08
      // The slow drift at rest needs only every other frame; a change of face or the cursor gets them all.
      odd = !odd
      if (odd || mouse.on > 0.01 || now - began < MORPH * 1.1) draw(now)
      raf = requestAnimationFrame(loop)
    }
    const run = () => {
      cancelAnimationFrame(raf)
      if (still) draw(0)
      else if (seen) raf = requestAnimationFrame(loop)
    }

    const go = (i: number) => {
      wanted = i
      if (!seen || !tones[i] || i === to) return
      from = to
      to = i
      began = performance.now()
      if (still) draw(0)
    }
    show.current = go

    const measure = () => {
      const w = stage.clientWidth
      const h = stage.clientHeight
      if (!w || !h) return
      const phone = w < 900
      // On phones the portrait stands on the text, wherever that starts.
      const floor = (stage.querySelector<HTMLElement>('.tm-people')?.getBoundingClientRect().top ?? 0) - stage.getBoundingClientRect().top + 6
      const size = phone ? Math.min(w * 1.04, floor - 8) : Math.min(h * 0.96, w * 0.56)
      const step = Math.min(6, Math.max(3.4, size / 142))
      const dpr = Math.min(2, devicePixelRatio || 1)
      const y = phone ? Math.floor((floor - size) / step) * step : Math.round((h - size) / step) * step
      f = { w, h, dpr, step, size, phone, x: Math.round((phone ? (w - size) / 2 : w * 0.715 - size / 2) / DX) * DX, y: Math.max(0, y) }
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      try {
        tones = imgs.map((im) => (im ? readTone(im, f!) : null))
        if (tones.some(Boolean)) onReady()
      } catch {
        // The photo host refuses pixel access: the plain photos stay visible instead.
        tones = []
      }
      if (still) draw(0)
    }

    key.split('|').forEach((src, i) => {
      if (!src) return
      const im = new Image()
      im.crossOrigin = 'anonymous'
      im.onload = () => {
        if (dead) return
        imgs[i] = im
        measure()
        go(wanted)
      }
      im.src = src
    })

    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      if (seen) {
        go(wanted)
        run()
      } else cancelAnimationFrame(raf)
    }, { threshold: 0.15 })
    io.observe(stage)
    const ro = new ResizeObserver(measure)
    ro.observe(stage)

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.goal = 1
    }
    const leave = () => { mouse.goal = 0 }
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerleave', leave)

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerleave', leave)
    }
  }, [key, onReady])

  useEffect(() => { show.current(active) }, [active])

  return <canvas ref={ref} className="tm-canvas" aria-hidden="true" />
}
