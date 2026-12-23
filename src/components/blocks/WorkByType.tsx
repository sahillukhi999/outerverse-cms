'use client'

import { useEffect, useRef, useState } from 'react'
import type { WorkTypeId } from '@/lib/workType'
import { ArrowUpRight, SmartLink } from '../ui'
import { FeaturedWorkArt } from './FeaturedWorkArt'

export type WorkItem = {
  id: number | string
  slug: string
  title: string
  line: string
  practice: string
  status: string
  imageUrl: string
  imageAlt: string
}
export type WorkGroup = { id: WorkTypeId; name: string; text: string; items: WorkItem[] }

/** Long sections start with this many projects and a button for the rest. */
const FIRST = 6
const LONG = 8

function Section({ g }: { g: WorkGroup }) {
  const [all, setAll] = useState(g.items.length <= LONG)
  const gridRef = useRef<HTMLUListElement>(null)
  const items = all ? g.items : g.items.slice(0, FIRST)
  const showAll = () => {
    setAll(true)
    // Keep keyboard users in place: move on to the first project that was hidden.
    requestAnimationFrame(() => gridRef.current?.querySelectorAll('a')[FIRST]?.focus({ preventScroll: true }))
  }
  return (
    <section className={`wt-sec wt-${g.id}`} id={`work-${g.id}`} aria-labelledby={`work-${g.id}-h`}>
      <div className="wt-side">
        <h2 id={`work-${g.id}-h`}>{g.name}</h2>
        <p>{g.text}</p>
        <span className="wt-count">{g.items.length} {g.items.length === 1 ? 'project' : 'projects'}</span>
      </div>
      <div>
        <ul className="wt-grid" ref={gridRef}>
          {items.map((p) => (
            <li key={p.id}>
              <SmartLink href={`/projects/${p.slug}`} className="wt-card">
                <div className="wt-img">
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.imageAlt} loading="lazy" decoding="async" />
                  ) : (
                    <div className="wt-art"><FeaturedWorkArt slug={p.slug} title={p.title} practice={p.practice} status={p.status} /></div>
                  )}
                </div>
                <div className="wt-cap">
                  <div>
                    <h3>{p.title}</h3>
                    {p.line && <p>{p.line}</p>}
                  </div>
                  <span className="wt-go"><ArrowUpRight /></span>
                </div>
              </SmartLink>
            </li>
          ))}
        </ul>
        {!all && <button type="button" className="wt-more" onClick={showAll}>Show all {g.items.length} {g.name} projects</button>}
      </div>
    </section>
  )
}

/** Work page: one section per project type, with a bar that stays on screen and jumps between them. */
export function WorkByType({ groups }: { groups: WorkGroup[] }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState<string>(groups[0]?.id)

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id.replace('work-', ''))),
      { rootMargin: '-35% 0px -64% 0px' },
    )
    rootRef.current?.querySelectorAll('.wt-sec').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // On phones the bar scrolls sideways: keep the current type in view.
  useEffect(() => {
    const bar = barRef.current
    const tab = bar?.querySelector<HTMLElement>('[aria-current]')
    if (bar && tab) bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  return (
    <div className="wt" ref={rootRef}>
      <nav className="wt-bar" ref={barRef} aria-label="Project types">
        {groups.map((g) => (
          <a key={g.id} href={`#work-${g.id}`} aria-current={active === g.id ? 'true' : undefined}>
            {g.name}<small>{g.items.length}</small>
          </a>
        ))}
      </nav>
      {groups.map((g) => <Section key={g.id} g={g} />)}
    </div>
  )
}
