'use client'

import { useRef } from 'react'
import { ServiceIcon } from '../ServiceIcon'

/** Labels are typed in the CMS, so the icon is picked from the words in them. */
const ICONS: [RegExp, string][] = [
  [/automat|workflow/i, 'erp'],
  [/\bai\b|agent/i, 'agents'],
  [/data|analytic/i, 'database'],
  [/cloud|devops/i, 'cloud'],
  [/mobile|app/i, 'mobile'],
  [/web|site/i, 'web'],
  [/design|ux/i, 'design'],
  [/software|code|backend|api/i, 'frontend'],
]
const iconFor = (label: string) => ICONS.find(([re]) => re.test(label))?.[1] || 'cube'

/** A lightweight system graphic: connected nodes around a centre. Tilts gently with the cursor; nodes highlight on hover or focus. */
export function HeroGraphic({ nodes, centre, on, onActive: setOn }: { nodes: string[]; centre: string; on: number | null; onActive: (i: number | null) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const n = Math.max(nodes.length, 1)
  const pts = nodes.map((label, i) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180)
    return { label, x: 50 + Math.cos(a) * 38, y: 50 + Math.sin(a) * 38 }
  })

  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(px * 11).toFixed(2)}deg`)
  }
  const leave = () => {
    ref.current?.style.setProperty('--rx', '0deg')
    ref.current?.style.setProperty('--ry', '0deg')
    setOn(null)
  }

  return (
    <div className="hg" ref={ref} onPointerMove={move} onPointerLeave={leave} aria-hidden={false}>
      <div className="hg-stage">
        <svg className="hg-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="50" cy="50" r="38" className="hg-ring" />
          <circle cx="50" cy="50" r="24" className="hg-ring faint" />
          {pts.map((p, i) => (
            <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} className={`hg-line${on === i ? ' on' : ''}`} style={{ ['--i' as string]: i }} />
          ))}
        </svg>
        <div className="hg-core"><b>{centre}</b></div>
        {pts.map((p, i) => (
          <button
            key={i}
            type="button"
            className={`hg-node${on === i ? ' on' : ''}`}
            style={{ left: `${p.x}%`, top: `${p.y}%`, ['--i' as string]: i }}
            onPointerEnter={() => setOn(i)}
            onFocus={() => setOn(i)}
            onBlur={() => setOn(null)}
            onClick={() => setOn(i)}
          >
            <ServiceIcon name={iconFor(p.label)} size={18} />{p.label}
          </button>
        ))}
      </div>
    </div>
  )
}
