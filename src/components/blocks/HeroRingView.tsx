'use client'
import React, { useEffect, useRef } from 'react'
import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'
import type { Media, Service } from '@/payload-types'
import { ServiceIcon } from '../ServiceIcon'
import { slugify } from '@/lib/slug'

const url = (m: unknown) => (m && typeof m === 'object' ? ((m as Media).sizes?.thumb?.url || (m as Media).url || '') : '')

export function HeroRingView({ block, services }: { block: BlockOf<'heroRing'>; services: Service[] }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current!, ring = ringRef.current!, tip = tipRef.current!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const cards = Array.from(ring.children) as HTMLElement[]
    const n = cards.length
    let angle = 0, vel = still ? 0 : 0.08, paused = false, drag = false, lastX = 0, lastT = 0, r = 0, visible = true, raf = 0

    const place = () => {
      const small = innerWidth < 760, cw = small ? 110 : 180
      r = Math.round((cw + (small ? 14 : 22)) / (2 * Math.tan(Math.PI / n)))
      cards.forEach((c, i) => (c.style.transform = `rotateY(${(i * 360) / n}deg) translateZ(${r}px)`))
    }
    place()
    addEventListener('resize', place)
    const io = new IntersectionObserver((es) => (visible = es[0].isIntersecting))
    io.observe(stage)

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      if (!drag) { vel += ((still || paused ? 0 : 0.08) - vel) * (paused ? 0.14 : 0.02); angle += vel }
      const hp = still ? 0 : Math.max(0, Math.min(1, scrollY / 700))
      ring.style.transform = `translateY(${-hp * 90}px) rotateX(${-6 - hp * 22}deg) rotateY(${angle}deg)`
      // cards on the far side of the ring face away: fade them so their mirrored text never shows
      cards.forEach((c, i) => {
        const rear = Math.cos(((i * 360) / n + angle) * (Math.PI / 180)) < -0.15
        if (rear !== c.classList.contains('rear')) c.classList.toggle('rear', rear)
      })
    }
    raf = requestAnimationFrame(frame)

    let pend = false, sx = 0, pid = 0
    const down = (e: PointerEvent) => { pend = true; sx = e.clientX; pid = e.pointerId; lastX = e.clientX; lastT = performance.now(); paused = false; tip.classList.remove('on') }
    const move = (e: PointerEvent) => {
      if (pend && !drag && Math.abs(e.clientX - sx) > 6) { drag = true; try { stage.setPointerCapture(pid) } catch { /* ignore */ } }
      if (drag) {
        const dx = e.clientX - lastX, now = performance.now()
        angle += dx * 0.25; vel = (dx * 0.25) / Math.max(1, (now - lastT) / 16)
        lastX = e.clientX; lastT = now
        return
      }
      const c = (e.target as HTMLElement).closest('.card') as HTMLElement | null
      paused = !!c && c.classList.contains('svc-card')
      if (c && c.dataset.label) { tip.textContent = c.dataset.label; tip.style.left = e.clientX + 'px'; tip.style.top = e.clientY + 'px'; tip.classList.add('on') }
      else tip.classList.remove('on')
    }
    const up = () => { drag = false; pend = false }
    const leave = () => { paused = false; tip.classList.remove('on') }
    stage.addEventListener('pointerdown', down)
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerup', up)
    stage.addEventListener('pointercancel', up)
    stage.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', place)
      stage.removeEventListener('pointerdown', down); stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerup', up); stage.removeEventListener('pointercancel', up); stage.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <section className="hero dots">
      <div className="wrap hero-head">
        <Pill text={block.pill} />
        <h1><Lines text={block.heading} /></h1>
        {block.subheading && <p className="hero-sub">{block.subheading}</p>}
      </div>

      {(block.ringHeading || block.ringText) && (
        <div className="wrap ring-head">
          {block.ringHeading && <h2>{block.ringHeading}</h2>}
          {block.ringText && <p>{block.ringText}</p>}
        </div>
      )}
      <div className="stage-wrap">
        <div className="stage" ref={stageRef} aria-label="Our work, drag to spin">
          <div className="ring" ref={ringRef}>
            {services.map((sv, i) => (
              <div key={sv.id} className={`card svc-card ${sv.color || 'o'}`}>
                <div className="svc-in">
                  <div className="face front">
                    <span className="svc-n">{String(i + 1).padStart(2, '0')}</span>
                    <b className={sv.name.length > 22 ? 'long' : undefined}>{sv.name}</b>
                    <div className="svc-techs">
                      {sv.techs?.length ? (
                        sv.techs.map((t) => (
                          <span key={t.id || t.name} className="svc-tech" title={t.name}>
                            <img src={url(t.logo)} alt={t.name} draggable={false} />
                          </span>
                        ))
                      ) : (
                        <span className="svc-tech">
                          {sv.customLogo ? <img src={url(sv.customLogo)} alt="" draggable={false} /> : <ServiceIcon name={sv.icon} size={20} />}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="face back">
                    <span className="svc-n">{sv.name}</span>
                    {sv.summary && <p>{sv.summary}</p>}
                    {!!sv.points?.length && <ul>{sv.points.map((pt) => <li key={pt.id || pt.text}>{pt.text}</li>)}</ul>}
                    <a className="svc-more" href={`/services#${slugify(sv.name)}`}>Learn more <span aria-hidden="true">→</span></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {block.dragHint && <p className="spin-hint">{block.dragHint}</p>}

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
      <div className="tip" ref={tipRef} />
    </section>
  )
}
