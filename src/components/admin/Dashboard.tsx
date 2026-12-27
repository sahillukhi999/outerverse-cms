import React from 'react'
import Link from 'next/link'
import type { Payload, TypedUser } from 'payload'
import { Icon } from './icons'
import { StarterImport } from './StarterImport'

type Props = { payload: Payload; user?: TypedUser | null }

const sections = [
  { slug: 'pages', label: 'Pages', icon: 'pages', hint: 'Every page on the site' },
  { slug: 'projects', label: 'Projects', icon: 'projects', hint: 'Portfolio and case studies' },
  { slug: 'products', label: 'Products', icon: 'products', hint: 'Your own products' },
  { slug: 'team', label: 'Team', icon: 'team', hint: 'Leadership cards' },
  { slug: 'media', label: 'Images', icon: 'media', hint: 'Media library' },
] as const

const titleField: Record<string, string> = { pages: 'title', projects: 'title', products: 'name', team: 'name' }

function timeAgo(date: string) {
  const s = Math.max(1, Math.round((Date.now() - new Date(date).getTime()) / 1000))
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)} min ago`
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`
  if (s < 86400 * 30) return `${Math.floor(s / 86400)} d ago`
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

function greeting() {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date()))
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

export default async function Dashboard({ payload, user }: Props) {
  const counts = await Promise.all(sections.map((s) => payload.count({ collection: s.slug, overrideAccess: true }).then((r) => r.totalDocs)))
  const hasContent = counts[0] > 0

  const recentLists = await Promise.all(
    (['pages', 'projects', 'products', 'team'] as const).map((slug) =>
      payload.find({ collection: slug, sort: '-updatedAt', limit: 6, depth: 0, overrideAccess: true }).then((r) =>
        r.docs.map((d: any) => ({ slug, id: d.id, title: d[titleField[slug]] || 'Untitled', updatedAt: d.updatedAt as string, status: d._status as string | undefined })),
      ),
    ),
  )
  const recent = recentLists.flat().sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt)).slice(0, 7)
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })

  const checklist = [
    { done: true, label: 'Create your admin account' },
    { done: hasContent, label: 'Import the starter content' },
    { done: !!settings.logo && !!settings.email, label: 'Add your logo and contact details', href: '/admin/globals/site-settings' },
    { done: counts[1] > 0 && counts[3] > 0, label: 'Add projects and team members', href: '/admin/collections/projects' },
  ]
  const doneCount = checklist.filter((c) => c.done).length
  const name = (user as any)?.name || (user?.email ? String(user.email).split('@')[0] : '')

  const actions = [
    { href: '/admin/collections/pages/create', icon: 'pages', label: 'New page' },
    { href: '/admin/collections/projects/create', icon: 'projects', label: 'New project' },
    { href: '/admin/collections/team/create', icon: 'team', label: 'Add team member' },
    { href: '/admin/collections/media/create', icon: 'upload', label: 'Upload image' },
    { href: '/admin/globals/site-settings', icon: 'settings', label: 'Site settings' },
  ]
  const typeLabel: Record<string, string> = { pages: 'Page', projects: 'Project', products: 'Product', team: 'Team' }

  return (
    <div className="ov-dash">
      <header className="ov-dash__head">
        <div>
          <p className="ov-eyebrow">{settings.siteName || 'OuterVerse'} CMS</p>
          <h1>{greeting()}{name ? `, ${name}` : ''}</h1>
          <p className="ov-muted">Edit pages, projects and your team. Changes go live as soon as you publish.</p>
        </div>
        <div className="ov-dash__head-actions">
          <a className="ov-btn ov-btn--ghost" href="/" target="_blank" rel="noreferrer"><Icon name="external" size={16} />View website</a>
          <Link className="ov-btn ov-btn--primary" href="/admin/collections/pages/create"><Icon name="plus" size={16} />New page</Link>
        </div>
      </header>

      {!hasContent && <StarterImport />}

      <section className="ov-stats" aria-label="Content overview">
        {sections.map((s, i) => (
          <a key={s.slug} className="ov-stat" href={`/admin/collections/${s.slug}`}>
            <span className="ov-stat__icon"><Icon name={s.icon} /></span>
            <span className="ov-stat__num">{counts[i]}</span>
            <span className="ov-stat__label">{s.label}</span>
            <span className="ov-stat__hint">{s.hint}</span>
          </a>
        ))}
      </section>

      <div className="ov-grid">
        <section className="ov-card ov-card--recent">
          <div className="ov-card__head">
            <h2>Recent changes</h2>
            <span className="ov-muted ov-small">Last edited first</span>
          </div>
          {recent.length ? (
            <ul className="ov-recent">
              {recent.map((r) => (
                <li key={`${r.slug}-${r.id}`}>
                  <a href={`/admin/collections/${r.slug}/${r.id}`}>
                    <span className={`ov-chip ov-chip--${r.slug}`}>{typeLabel[r.slug]}</span>
                    <span className="ov-recent__title">{r.title}</span>
                    {r.status === 'draft' && <span className="ov-chip ov-chip--draft">Draft</span>}
                    <span className="ov-recent__time"><Icon name="clock" size={14} />{timeAgo(r.updatedAt)}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="ov-empty">Nothing here yet. Import the starter content or create your first page.</div>
          )}
        </section>

        <div className="ov-side">
          <section className="ov-card">
            <div className="ov-card__head"><h2>Quick actions</h2></div>
            <div className="ov-actions">
              {actions.map((a) => (
                <a key={a.href} href={a.href} className="ov-action">
                  <span className="ov-action__icon"><Icon name={a.icon} size={17} /></span>
                  {a.label}
                  <span className="ov-action__arrow"><Icon name="arrow" size={15} /></span>
                </a>
              ))}
            </div>
          </section>

          <section className="ov-card">
            <div className="ov-card__head">
              <h2>Setup</h2>
              <span className="ov-muted ov-small">{doneCount} of {checklist.length} done</span>
            </div>
            <div className="ov-progress"><span style={{ width: `${(doneCount / checklist.length) * 100}%` }} /></div>
            <ul className="ov-check">
              {checklist.map((c) => (
                <li key={c.label} className={c.done ? 'is-done' : ''}>
                  <span className="ov-check__box">{c.done && <Icon name="check" size={13} />}</span>
                  {c.href && !c.done ? <a href={c.href}>{c.label}</a> : <span>{c.label}</span>}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
