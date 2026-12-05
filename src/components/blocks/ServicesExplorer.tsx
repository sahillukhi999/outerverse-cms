'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { slugify } from '@/lib/slug'
import { ProjectCover } from '../ProjectCover'

export type ExplorerProject = { title: string; summary: string; practice: string }
type Area = { name: string; line: string; build: string[]; tools: string[]; proof: { label: string; url: string }[] }
type Group = { title: string; areas: Area[] }

const slugOf = (url: string) => /^\/projects\/([^/?#]+)/.exec(url)?.[1] || ''

/** Vertical selector (service lines) + one changing panel (area tabs, tags, tools, related project). Deep links like /services#crm-systems open the right area. */
export function ServicesExplorer({ groups, projects }: { groups: Group[]; projects: Record<string, ExplorerProject> }) {
  const [g, setG] = useState(0)
  const [a, setA] = useState(0)

  const fromHash = useCallback(() => {
    const h = decodeURIComponent(window.location.hash.slice(1))
    if (!h) return false
    for (let gi = 0; gi < groups.length; gi++) {
      const ai = groups[gi].areas.findIndex((x) => slugify(x.name) === h)
      if (ai >= 0) {
        setG(gi)
        setA(ai)
        document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return true
      }
    }
    return false
  }, [groups])

  useEffect(() => {
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [fromHash])

  const group = groups[g]
  if (!group) return null
  const area = group.areas[Math.min(a, group.areas.length - 1)]
  const spot = area?.proof.map((p) => ({ p, proj: projects[slugOf(p.url)] })).find((x) => x.proj)
  const others = (area?.proof || []).filter((p) => p !== spot?.p)

  return (
    <div className="cx-grid">
      <div className="cx-list" role="tablist" aria-label="Service lines">
        {groups.map((x, i) => (
          <button
            key={x.title}
            type="button"
            role="tab"
            aria-selected={i === g}
            className={`cx-item${i === g ? ' on' : ''}`}
            onClick={() => { setG(i); setA(0) }}
          >
            <span className="cx-i">{String(i + 1).padStart(2, '0')}</span>
            <span className="cx-t">{x.title}</span>
            <span className="cx-c">{x.areas.length}</span>
          </button>
        ))}
      </div>

      <div className="cx-panel" key={g}>
        <div className="cx-tabs" role="tablist" aria-label={`${group.title} areas`}>
          {group.areas.map((x, i) => (
            <button key={x.name} type="button" role="tab" aria-selected={i === a} className={`cx-tab${i === a ? ' on' : ''}`} onClick={() => setA(i)}>
              {x.name}
            </button>
          ))}
        </div>

        {area && (
          <div className="cx-area" key={area.name}>
            <div className="cx-info">
              <h3>{area.name}</h3>
              {area.line && <p className="cx-line">{area.line}</p>}
              {!!area.build.length && (
                <div className="cx-blk">
                  <small>What we build</small>
                  <ul className="cx-tags">{area.build.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
              )}
              {!!area.tools.length && (
                <div className="cx-blk">
                  <small>Tools we use</small>
                  <div className="cx-tools">{area.tools.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              )}
              <Link className="cx-go" href="/contact">Start a project like this <i>→</i></Link>
            </div>

            <div className="cx-proof">
              {spot ? (
                <Link href={spot.p.url} className="cx-spot">
                  <ProjectCover practice={spot.proj.practice} />
                  <div className="cx-sb">
                    <small>Related project{spot.proj.practice ? ` · ${spot.proj.practice}` : ''}</small>
                    <b>{spot.proj.title}</b>
                    {spot.proj.summary && <p>{spot.proj.summary}</p>}
                    <em>Read the case study →</em>
                  </div>
                </Link>
              ) : (
                <div className="cx-spot empty"><small>Related project</small><b>Case study coming soon</b></div>
              )}
              {!!others.length && (
                <div className="cx-more">
                  <small>More work</small>
                  {others.map((o) => (o.url ? <Link key={o.url} href={o.url}>{o.label}</Link> : <span key={o.label}>{o.label}</span>))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
