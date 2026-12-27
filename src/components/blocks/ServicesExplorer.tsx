'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { slugify } from '@/lib/slug'
import { CapabilityArt } from './CapabilityArt'

export type ExplorerProject = { title: string; summary: string; practice: string }
type Area = { name: string; line: string; build: string[]; tools: string[]; proof: { label: string; url: string }[] }
type Group = { title: string; areas: Area[] }

/** Light-theme service-line switcher with gliding active pill + directional bento transition. Deep links like /services#crm-systems switch to and highlight the matching card. */
export function ServicesExplorer({ groups }: { groups: Group[]; projects?: Record<string, ExplorerProject> }) {
  const [g, setG] = useState(0)
  const [displayed, setDisplayed] = useState(0)
  const [phase, setPhase] = useState<'idle' | 'leaving'>('idle')
  const [dir, setDir] = useState<1 | -1>(1)
  const [highlighted, setHighlighted] = useState<string | null>(null)
  const [thumb, setThumb] = useState({ x: 0, y: 0, w: 0, h: 0, ready: false })

  const navRef = useRef<HTMLDivElement | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const timerRef = useRef<number | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => clearTimer, [clearTimer])

  const switchTo = useCallback((nextIdx: number, highlightSlug: string | null = null) => {
    clearTimer()
    setG(nextIdx)
    setHighlighted(highlightSlug)

    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (nextIdx === displayed) {
      setPhase('idle')
      return
    }
    const nextDir: 1 | -1 = nextIdx > displayed ? 1 : -1
    setDir(nextDir)

    if (reduced) {
      setDisplayed(nextIdx)
      setPhase('idle')
      return
    }

    setPhase('leaving')
    timerRef.current = window.setTimeout(() => {
      setDisplayed(nextIdx)
      setPhase('idle')
      timerRef.current = null
    }, 180)
  }, [clearTimer, displayed])

  const measureThumb = useCallback(() => {
    const btn = tabRefs.current[g]
    if (!btn) return
    setThumb({ x: btn.offsetLeft, y: btn.offsetTop, w: btn.offsetWidth, h: btn.offsetHeight, ready: true })
  }, [g])

  useLayoutEffect(() => {
    measureThumb()
  }, [measureThumb, groups])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const ro = new ResizeObserver(measureThumb)
    ro.observe(nav)
    window.addEventListener('resize', measureThumb)
    document.fonts?.ready.then(measureThumb).catch(() => {})
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measureThumb)
    }
  }, [measureThumb])

  const fromHash = useCallback(() => {
    const h = decodeURIComponent(window.location.hash.slice(1))
    if (!h) return false
    for (let gi = 0; gi < groups.length; gi++) {
      const match = groups[gi].areas.find((x) => slugify(x.name) === h)
      if (match) {
        switchTo(gi, h)
        window.setTimeout(() => {
          const el = document.getElementById(h)
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
          else document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 240)
        return true
      }
    }
    return false
  }, [groups, switchTo])

  useEffect(() => {
    // The URL hash only exists in the browser, so it is read after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [fromHash])

  const group = groups[displayed]
  if (!group) return null

  return (
    <div className="cx-wrap">
      <div className="cx-nav-scroll">
        <div className="cx-nav" role="tablist" aria-label="Service lines" ref={navRef}>
          <span
            className={`cx-thumb${thumb.ready ? ' ready' : ''}`}
            aria-hidden="true"
            style={{ width: thumb.w, height: thumb.h, transform: `translate3d(${thumb.x}px, ${thumb.y}px, 0)` }}
          />
          {groups.map((x, i) => (
            <button
              key={`${x.title}-${i}`}
              ref={(el) => { tabRefs.current[i] = el }}
              type="button"
              role="tab"
              aria-selected={i === g}
              className={`cx-pill${i === g ? ' on' : ''}`}
              onClick={() => {
                switchTo(i, null)
                tabRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
              }}
            >
              <span>{x.title}</span>
              <span className="cx-count">{x.areas.length}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className={`cx-bento${phase === 'leaving' ? ' is-leaving' : ' is-entering'}`}
        role="tabpanel"
        aria-label={group.title}
        data-count={group.areas.length}
        data-dir={dir}
        key={displayed}
      >
        {group.areas.map((area, idx) => {
          const slug = slugify(area.name)
          const isSingle = group.areas.length === 1
          return (
            <article
              key={`${area.name}-${idx}`}
              id={slug}
              className={`cx-card${isSingle ? ' is-single' : ''}${highlighted === slug ? ' is-target' : ''}`}
              style={{ ['--i' as string]: idx }}
            >
              {isSingle ? (
                <>
                  <div className="cx-card-body">
                    <h3>{area.name}</h3>
                    {area.line && <p className="cx-line">{area.line}</p>}
                    {(!!area.build.length || !!area.tools.length) && (
                      <ul className="cx-chips">
                        {area.build.map((b, bi) => (
                          <li key={`b-${bi}-${b}`} className="cx-chip is-build">{b}</li>
                        ))}
                        {area.tools.map((t, ti) => (
                          <li key={`t-${ti}-${t}`} className="cx-chip is-tool">{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <CapabilityArt slug={slug} />
                </>
              ) : (
                <>
                  <h3>{area.name}</h3>
                  <CapabilityArt slug={slug} />
                  <div className="cx-card-foot">
                    {area.line && <p className="cx-line">{area.line}</p>}
                    {(!!area.build.length || !!area.tools.length) && (
                      <ul className="cx-chips">
                        {area.build.map((b, bi) => (
                          <li key={`b-${bi}-${b}`} className="cx-chip is-build">{b}</li>
                        ))}
                        {area.tools.map((t, ti) => (
                          <li key={`t-${ti}-${t}`} className="cx-chip is-tool">{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
