'use client'

import { useEffect, useRef } from 'react'
import { MetaLine } from './MetaPartner'
import { ArrowUpRight, SmartLink } from './ui'

export type LibraryProduct = {
  id: number | string
  name: string
  tag: string
  summary: string
  points: string[]
  link: string
  linkLabel: string
  imageUrl: string
  imageAlt: string
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const fileId = (name: string) => `file-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

/**
 * Products page: one folder (the product family) holding a file per product. Scrolling lifts the files
 * out of the folder; below, each file opens full size and they stack like index cards with their tabs showing.
 */
export function ProductLibrary({ name, intro, maker, items }: { name: string; intro: string; maker: string; items: LibraryProduct[] }) {
  const introRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = introRef.current
    const stage = stageRef.current
    if (!section || !stage) return
    let raf = 0
    const update = () => {
      raf = 0
      const room = section.offsetHeight - stage.offsetHeight
      // No room to scroll (phones, reduced motion): the folder simply stays closed.
      const t = room > 40 ? clamp01(-section.getBoundingClientRect().top / (room * 0.82)) : 0
      stage.style.setProperty('--p', easeInOut(t).toFixed(4))
    }
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
    }
  }, [])

  const middle = (items.length - 1) / 2
  return (
    <div className="lib">
      <section className="lib-intro" ref={introRef}>
        <div className="lib-stage dots" ref={stageRef}>
          <p className="lib-line">{intro}</p>
          <div className="lib-back" aria-hidden="true" />
          {items.map((p, i) => (
            <a
              key={p.id}
              href={`#${fileId(p.name)}`}
              className="lib-sheet"
              style={{ ['--i' as string]: i - middle, ['--lift' as string]: `${Math.abs(i - middle) * 26}px` }}
            >
              <span className="lib-sheet-top"><b>{p.name}</b><small>{p.tag}</small></span>
              <img src={p.imageUrl} alt="" />
            </a>
          ))}
          <div className="lib-front">
            <h1>{name}</h1>
            <p><span>{items.length} products</span><span>by {maker}</span></p>
          </div>
          <span className="sh-scroll lib-hint" aria-hidden="true"><i /></span>
        </div>
      </section>

      <div className="lib-files">
        {items.map((p, i) => [
          <div key={`${p.id}-mark`} id={fileId(p.name)} className="lib-mark" />,
          <article key={p.id} className="lib-file" style={{ ['--n' as string]: i }}>
            <a className="lib-tab" href={`#${fileId(p.name)}`}>{p.name}</a>
            <div className="lib-info">
              {p.tag && <span className="lib-tag">{p.tag}</span>}
              <h2>{p.name}</h2>
              <p>{p.summary}</p>
              {!!p.points.length && <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>}
              {p.link && <SmartLink href={p.link} className="btn btn-o">{p.linkLabel} <ArrowUpRight /></SmartLink>}
              {/^autotalk$/i.test(p.name.trim()) && <MetaLine className="lib-meta" />}
            </div>
            <div className="lib-shot"><img src={p.imageUrl} alt={p.imageAlt} loading="lazy" /></div>
          </article>,
        ])}
      </div>
    </div>
  )
}
