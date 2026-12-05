'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { GROUPS, practiceMeta } from '@/lib/practice'
import { ProjectCover } from '../ProjectCover'

export type PItem = { slug: string; title: string; practice: string; summary: string; status: string }

const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" /></svg>
)

function Card({ p, big, i }: { p: PItem; big?: boolean; i: number }) {
  return (
    <Link href={`/projects/${p.slug}`} className={`pcard${big ? ' pcard-big' : ''}`} style={{ ['--d' as string]: `${(i % 3) * 0.08}s` }}>
      <ProjectCover practice={p.practice} status={big ? p.status : null} tall={big} />
      <div className="pcard-body">
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
      </div>
      <span className="arrow"><Arrow /></span>
    </Link>
  )
}

/** Work page: filter chips by area, featured case studies first (larger), then the rest. */
export function ProjectsExplorer({ items, featured, featuredHeading, moreHeading }: { items: PItem[]; featured: string[]; featuredHeading: string; moreHeading: string }) {
  const areas = useMemo(() => GROUPS.filter((g) => items.some((p) => practiceMeta(p.practice).group === g)), [items])
  const [area, setArea] = useState('All')
  const shown = items.filter((p) => area === 'All' || practiceMeta(p.practice).group === area)
  const featAll = shown.filter((p) => featured.includes(p.slug))
  const feat = featAll.slice(0, 4)
  const rest = shown.filter((p) => !feat.includes(p))
  return (
    <>
      <div className="px-filter" role="tablist" aria-label="Filter projects by area">
        {['All', ...areas].map((a) => (
          <button key={a} role="tab" aria-selected={area === a} className={area === a ? 'on' : ''} onClick={() => setArea(a)}>{a}</button>
        ))}
      </div>
      {!!feat.length && (
        <>
          <h3 className="px-h">{featuredHeading}</h3>
          <div className="px-feat">{feat.map((p, i) => <Card key={p.slug} p={p} big i={i} />)}</div>
        </>
      )}
      {!!rest.length && (
        <>
          <h3 className="px-h">{feat.length ? moreHeading : 'Projects'}</h3>
          <div className="pgrid px-grid">{rest.map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div>
        </>
      )}
      {!shown.length && <p className="center" style={{ marginTop: 40, color: 'var(--mute)' }}>No projects in this area yet.</p>}
    </>
  )
}
