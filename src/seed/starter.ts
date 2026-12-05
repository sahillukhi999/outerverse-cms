/**
 * Loads the OuterVerse site content into the CMS.
 *
 * Source of truth: the original OuterVerse website's Supabase project (portfolio projects, case studies,
 * testimonials, newsletters) plus the copy that was hardcoded in that site (services, FAQs, process, team, contact).
 * Everything lands in Payload collections, so from here on the CMS is the only place content is edited.
 *
 * The import is idempotent and resumable: re-running it only creates what is missing. `budgetMs` lets the
 * admin-dashboard button run it in several short requests (serverless time limits).
 */
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import type { Payload } from 'payload'
import services from './legacy/services.json'
import { ABOUT, LEADERS, LOCATIONS } from './legacy/about'
import { CONTACT_PAGE, FAQ_ITEMS, HOME, PRIVACY, RING, SERVICES_PAGE, TERMS, WORK_PAGE } from './legacy/restructure'
import { SITE, TEAM } from './legacy/content'

const SUPABASE_URL = (process.env.LEGACY_SUPABASE_URL || 'https://roheisdmgdbmlzpihdnn.supabase.co').replace(/\/$/, '')
// Public (anon, read-only) key that the old website shipped to every browser.
const SUPABASE_KEY =
  process.env.LEGACY_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvaGVpc2RtZ2RibWx6cGloZG5uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwMzE5MjcsImV4cCI6MjA4MzYwNzkyN30.uvTbVvm_pW4EwugxpnwKkiOQso2qIPaxE7PQEtg31qk'

/* ---------- Lexical helpers (rich text) ---------- */
const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const para = (t: string) => ({ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0, textStyle: '', children: [text(t)] })
const h = (t: string) => ({ type: 'heading', tag: 'h2', format: '', indent: 0, version: 1, direction: 'ltr', children: [text(t)] })
const ul = (items: string[]) => ({
  type: 'list', listType: 'bullet', start: 1, tag: 'ul', format: '', indent: 0, version: 1, direction: 'ltr',
  children: items.map((t, i) => ({ type: 'listitem', value: i + 1, format: '', indent: 0, version: 1, direction: 'ltr', children: [text(t)] })),
})
const doc = (...children: object[]) => ({ root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children } }) as any

const CATEGORY_LABELS: Record<string, string> = {
  voice_ai: 'Voice AI', ai: 'AI & Generative AI', ml: 'Machine learning', cv: 'Computer vision', agentic: 'Agentic AI',
  software: 'Software', frontend: 'Frontend & Websites', mobile: 'Mobile apps', ui_ux: 'UI/UX design', crm: 'CRM & Operations',
}

const slugify = (s: string) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
const prettify = (s: string) => (/^[a-z0-9-]+$/.test(s) ? s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') : s.trim())
const asList = (v: unknown): string[] => (Array.isArray(v) ? v.map(String).filter(Boolean) : [])
const items = (v: unknown, key = 'text') => asList(v).map((x) => ({ [key]: x }))

async function rest(table: string): Promise<any[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } })
  if (!res.ok) throw new Error(`Couldn't read "${table}" from the old Supabase project (${res.status}). Check LEGACY_SUPABASE_URL / LEGACY_SUPABASE_ANON_KEY.`)
  return res.json()
}

/** Image URLs can be a JSON array, a single string, or a base64 data URL. */
function imageList(...vals: unknown[]): string[] {
  const out: string[] = []
  for (const v of vals) {
    if (!v) continue
    if (Array.isArray(v)) out.push(...v.map(String))
    else if (typeof v === 'string') {
      try {
        const d = JSON.parse(v)
        if (Array.isArray(d)) { out.push(...d.map(String)); continue }
      } catch { /* plain string */ }
      out.push(v)
    }
  }
  return [...new Set(out.map((s) => s.trim()).filter(Boolean))]
}

export async function hasContent(payload: Payload) {
  return (await payload.count({ collection: 'pages', overrideAccess: true })).totalDocs > 0
}

type Ctx = { payload: Payload; deadline: number; media: Map<string, number>; log: (m: string) => void }
const timeUp = (c: Ctx) => Date.now() > c.deadline

/* ---------- media ---------- */
async function loadMediaIndex(payload: Payload) {
  const map = new Map<string, number>()
  let page = 1
  for (;;) {
    const r = await payload.find({ collection: 'media', limit: 500, page, depth: 0, pagination: true, overrideAccess: true, select: { filename: true } as any })
    for (const d of r.docs) if (d.filename) map.set(d.filename as string, d.id as number)
    if (!r.hasNextPage) break
    page++
  }
  return map
}

const EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg', 'image/avif': 'avif' }

/** Upload one image (URL, data URL or local file) once. Returns the media id, or undefined if it couldn't be fetched. */
async function image(c: Ctx, src: string, alt: string): Promise<number | undefined> {
  const key = crypto.createHash('sha1').update(src.length > 400 ? src.slice(0, 200) + src.length : src).digest('hex').slice(0, 12)
  const known = [...Object.values(EXT), 'jpeg'].map((e) => `legacy-${key}.${e}`).find((f) => c.media.has(f))
  if (known) return c.media.get(known)
  try {
    let data: Buffer, mimetype: string
    if (src.startsWith('data:')) {
      const m = /^data:([^;,]+);base64,(.*)$/s.exec(src)
      if (!m) return undefined
      mimetype = m[1]; data = Buffer.from(m[2], 'base64')
    } else {
      const res = await fetch(src, { signal: AbortSignal.timeout(25000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      mimetype = (res.headers.get('content-type') || '').split(';')[0] || 'image/jpeg'
      data = Buffer.from(await res.arrayBuffer())
    }
    if (!mimetype.startsWith('image/')) return undefined
    const name = `legacy-${key}.${EXT[mimetype] || 'jpg'}`
    const doc = await c.payload.create({ collection: 'media', data: { alt }, file: { data, mimetype, name, size: data.length }, overrideAccess: true })
    c.media.set(doc.filename as string, doc.id as number)
    return doc.id as number
  } catch (e) {
    c.log(`skipped image (${e instanceof Error ? e.message : e}): ${src.slice(0, 90)}`)
    return undefined
  }
}

/** Bundled files (logo, team photos) used when the site is first set up. */
async function asset(c: Ctx, file: string, alt: string) {
  const name = `legacy-${file}`
  if (c.media.has(name)) return c.media.get(name)!
  const data = fs.readFileSync(path.resolve(process.cwd(), 'src/seed/assets', file))
  const mimetype = file.endsWith('.png') ? 'image/png' : 'image/jpeg'
  const doc = await c.payload.create({ collection: 'media', data: { alt }, file: { data, mimetype, name, size: data.length }, overrideAccess: true })
  c.media.set(doc.filename as string, doc.id as number)
  return doc.id as number
}

async function upsert(payload: Payload, collection: 'team' | 'projects' | 'pages' | 'testimonials' | 'posts' | 'services', field: string, value: string, data: any, overwrite = false) {
  const found = await payload.find({ collection, where: { [field]: { equals: value } }, limit: 1, draft: false, overrideAccess: true, depth: 0 })
  if (found.docs[0]) {
    if (overwrite) await payload.update({ collection, id: found.docs[0].id, data, overrideAccess: true } as any)
    return found.docs[0].id as number
  }
  return (await payload.create({ collection, data, draft: false, overrideAccess: true } as any)).id as number
}

/* ---------- projects (portfolio_projects + case_studies) ---------- */
async function importProjects(c: Ctx): Promise<{ ids: Record<string, number>; images: Record<string, number>; done: boolean }> {
  const [portfolio, cases] = await Promise.all([rest('portfolio_projects'), rest('case_studies')])
  type Row = Record<string, any>
  const merged = new Map<string, Row>()
  const caseBySlug = new Map<string, Row>(cases.filter((r) => r.visible !== false).map((r) => [r.slug, r]))
  const used = new Set<string>()
  const slugFor = (r: Row) => {
    let s = r.slug || slugify(prettify(r.title))
    if (used.has(s) && !caseBySlug.has(s)) s = `${s}-${slugify(r.category || 'project')}`
    return s
  }
  for (const r of portfolio.filter((x) => x.visible !== false)) {
    const slug = slugFor(r)
    used.add(slug)
    const cs = caseBySlug.get(slug)
    merged.set(slug, { ...r, ...(cs ? Object.fromEntries(Object.entries(cs).filter(([, v]) => v != null && !(Array.isArray(v) && !v.length))) : {}), _slug: slug, _legacy: `${r.id}${cs ? `+cs${cs.id}` : ''}`, _portfolioImages: r.image, _caseImages: cs ? [cs.image, cs.images] : [] })
  }
  for (const [slug, cs] of caseBySlug) if (!merged.has(slug)) merged.set(slug, { ...cs, _slug: slug, _legacy: `cs${cs.id}`, _caseImages: [cs.image, cs.images] })

  const ids: Record<string, number> = {}
  const covers: Record<string, number> = {}
  const rows = [...merged.values()].sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999) || a.id - b.id)
  let n = 0
  for (const r of rows) {
    const slug: string = r._slug
    const existing = await c.payload.find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true })
    if (existing.docs[0]) { ids[slug] = existing.docs[0].id as number; const im = (existing.docs[0] as any).image; if (im) covers[slug] = typeof im === 'object' ? im.id : im; n++; continue }
    if (timeUp(c)) return { ids, images: covers, done: false }

    const title = prettify(r.title)
    const srcs = imageList(r._caseImages?.[0], r._caseImages?.[1], r._portfolioImages, r.images).slice(0, 8)
    const mids: number[] = []
    for (const s of srcs) { const id = await image(c, s, title); if (id) mids.push(id) }
    const m = r.metrics && typeof r.metrics === 'object' ? r.metrics : null
    const tech = asList(r.tech)
    const data = {
      title,
      slug,
      practice: CATEGORY_LABELS[r.category] || r.category,
      category: r.category,
      industry: r.industry || undefined,
      status: r.status || undefined,
      platform: r.platform || undefined,
      service: r.service || undefined,
      stack: tech.slice(0, 5).join(', ') || undefined,
      summary: r.one_liner || r.description || title,
      longDescription: r.long_description && r.long_description !== r.description ? r.long_description : undefined,
      impact: r.impact || undefined,
      image: mids[0],
      gallery: mids.slice(1).map((id) => ({ image: id })),
      metrics: m?.value ? [{ value: String(m.value), label: String(m.description || m.type || '') }] : [],
      tags: items(r.tags, 'tag'),
      tech: items(tech, 'item'),
      features: items(r.features),
      integrations: items(r.integrations),
      atAGlance: items(r.at_a_glance),
      challenge: r.challenge || undefined,
      whatWeBuilt: items(r.what_we_built),
      howItWorks: r.how_it_works || undefined,
      hardProblems: Array.isArray(r.hard_problems) ? r.hard_problems.filter((x: any) => x?.title) : [],
      results: items(r.results),
      featured: r.priority != null,
      order: r.priority ?? 20 + n,
      legacyId: r._legacy,
    }
    ids[slug] = (await c.payload.create({ collection: 'projects', data: data as any, overrideAccess: true })).id as number
    if (mids[0]) covers[slug] = mids[0]
    n++
    c.log(`project ${n}/${rows.length}: ${title}`)
  }
  return { ids, images: covers, done: true }
}

/* ---------- testimonials / posts ---------- */
async function importTestimonials(c: Ctx) {
  for (const t of await rest('testimonials')) {
    const found = await c.payload.find({ collection: 'testimonials', where: { name: { equals: t.name } }, limit: 1, depth: 0, overrideAccess: true })
    if (found.docs[0]) {
      // The old site's testimonials look like placeholders: keep them in the CMS, but hidden until real ones exist.
      if ((found.docs[0] as any).visible) await c.payload.update({ collection: 'testimonials', id: found.docs[0].id, data: { visible: false } as any, overrideAccess: true })
      continue
    }
    const photo = t.image ? await image(c, t.image, t.name) : undefined
    await c.payload.create({
      collection: 'testimonials',
      data: { name: t.name, role: t.role || undefined, quote: t.content, photo, rating: t.rating ?? 5, order: t.sort_order ?? 10, visible: false } as any,
      overrideAccess: true,
    })
  }
}

async function importPosts(c: Ctx) {
  for (const n of await rest('newsletters')) {
    if (n.status && n.status !== 'published') continue
    const title = n.headline || `Newsletter ${n.newsletter_date}`
    const slug = `${slugify(title).slice(0, 80)}-${n.newsletter_date}`
    const body = String(n.content || '')
    const excerpt = (body.match(/^\*(.+)\*\s*$/m)?.[1] || body.replace(/^#.*$/gm, '').replace(/[*_#>`]/g, '').trim().slice(0, 220)).trim()
    await upsert(c.payload, 'posts', 'legacyId', String(n.id), {
      title, slug, excerpt, content: body, topic: n.topic_focus || undefined, wordCount: n.word_count || undefined,
      publishedAt: n.generated_at || n.newsletter_date, legacyId: String(n.id), _status: 'published',
    })
  }
}

/* ---------- team, pages, settings ---------- */
export async function importContent(c: Ctx, covers: Record<string, number>, ids: Record<string, number>) {
  const { payload } = c
  const photo: Record<string, number> = {}
  for (const t of TEAM) photo[t.name] = await asset(c, t.photo, t.name)
  const logo = await asset(c, 'logo-mark.png', 'OuterVerse logo')

  const teamId: Record<string, number> = {}
  for (const t of TEAM) {
    const lead = LEADERS.find((l) => l.name === t.name)
    teamId[t.name] = await upsert(payload, 'team', 'name', t.name, {
      name: t.name, role: lead?.role || t.role, credentials: t.credentials || undefined, focus: lead?.focus, bio: lead?.bio, linkedin: lead?.linkedin || undefined,
      photo: photo[t.name], email: t.email || undefined, order: t.order, highlights: t.highlights.map((x) => ({ text: x })),
    }, true)
  }

  for (const [i, sv] of RING.entries()) {
    const techs: { name: string; logo: number }[] = []
    for (const [slug, label] of sv.techs) {
      const logo = await image(c, `https://cdn.simpleicons.org/${slug}`, `${label} logo`)
      if (logo) techs.push({ name: label, logo })
    }
    await upsert(payload, 'services', 'name', sv.name, { name: sv.name, icon: sv.icon, color: sv.color, techs, summary: sv.summary, points: sv.points.map((text) => ({ text })), order: i + 1 }, true)
  }

  const pick = (...slugs: string[]) => slugs.map((s) => covers[s]).filter(Boolean)
  const cover = Object.values(covers)
  const svcImg = [pick('ai-calling-platform')[0] || cover[0], pick('pos-inventory-system')[0] || cover[1], cover[2], cover[3], cover[4]]
  const svcItems = (services as any[]).map((s, i) => ({
    title: s.title, tagline: s.tagline, text: s.description, tags: s.keyBenefits.map((tag: string) => ({ tag })), image: svcImg[i], link: '/projects',
  }))

  const workIds = HOME.work.slugs.map((sl) => ids[sl]).filter(Boolean)
  const home = {
    title: 'Home', slug: 'home', _status: 'published',
    meta: { title: HOME.title, description: HOME.description },
    layout: [
      { blockType: 'heroRing', pill: HOME.hero.pill, heading: HOME.hero.heading, subheading: HOME.hero.sub, ringHeading: HOME.ring.heading, ringText: HOME.ring.text, dragHint: 'DRAG TO SPIN', stats: SITE.heroStats },
      { blockType: 'featuredWork', pill: HOME.work.pill, heading: HOME.work.heading, projects: workIds, viewAll: { label: 'See all work', url: '/projects' } },
      { blockType: 'aboutShort', pill: HOME.about.pill, heading: HOME.about.heading, text: HOME.about.text, link: HOME.about.link },
    ],
  }
  const A = ABOUT
  const about = {
    title: 'About', slug: 'about', _status: 'published',
    meta: A.meta,
    layout: [
      { blockType: 'aboutHero', pill: A.hero.pill, heading: A.hero.heading, text: A.hero.text, primaryButton: A.hero.primary, secondaryButton: A.hero.secondary, badges: A.hero.badges.map((text) => ({ text })) },
      { blockType: 'story', pill: A.story.pill, heading: A.story.heading, paragraphs: A.story.paragraphs.map((text) => ({ text })), founders: [teamId['Sahil Lukhi'], teamId['Devang Patel']] },
      { blockType: 'numbersBand', pill: A.numbers.pill, heading: A.numbers.heading, items: A.numbers.items },
      { blockType: 'team', pill: A.team.pill, heading: A.team.heading, text: A.team.text },
      { blockType: 'processSteps', pill: A.process.pill, heading: A.process.heading, text: A.process.text, deliverablesLabel: A.process.label, steps: A.process.steps.map((st) => ({ ...st, deliverables: st.deliverables.map((text) => ({ text })) })) },
      { blockType: 'principles', pill: A.principles.pill, heading: A.principles.heading, text: A.principles.text, items: A.principles.items },
    ],
  }
  const projectsPage = {
    title: 'Projects', slug: 'projects', _status: 'published',
    meta: WORK_PAGE.meta,
    layout: [
      { blockType: 'pageHeader', pill: WORK_PAGE.header.pill, heading: WORK_PAGE.header.heading, text: WORK_PAGE.header.text },
      { blockType: 'projectsGrid', pill: 'All projects', heading: 'Browse the work.', featuredHeading: 'Featured case studies', moreHeading: 'More projects' },
    ],
  }
  const contact = {
    title: 'Contact', slug: 'contact', _status: 'published',
    meta: CONTACT_PAGE.meta,
    layout: [
      { blockType: 'contactInfo', pill: 'Contact', heading: "Let's talk about what you want to build.", text: 'Book a free 30-minute call, or email us. We reply within one business day.', bookingLink: SITE.contact.calLink, phoneNote: ABOUT.contact.phoneNote, people: TEAM.filter((t) => t.email).map((t) => ({ name: t.name, email: t.email, role: LEADERS.find((l) => l.name === t.name)?.role || t.role })) },
      { blockType: 'locations', pill: LOCATIONS.pill, heading: LOCATIONS.heading, text: LOCATIONS.text, items: LOCATIONS.items },
      { blockType: 'faq', pill: 'FAQ', heading: 'Frequently asked\nquestions.', items: FAQ_ITEMS },
    ],
  }
  const SP = SERVICES_PAGE
  const servicesPage = {
    title: SP.title, slug: 'services', _status: 'published',
    meta: SP.meta,
    layout: [
      { blockType: 'servicesHero', pill: SP.hero.pill, heading: SP.hero.heading, text: SP.hero.text, primary: SP.hero.primary, secondary: SP.hero.secondary, nodes: SP.hero.nodes.map((label) => ({ label })), centre: 'OuterVerse' },
      {
        blockType: 'serviceAreas',
        groups: SP.groups.map((g) => ({ title: g.title, tone: g.tone, areas: g.areas.map((ar) => ({ name: ar.name, line: RING.find((r) => r.name === ar.name)?.summary, build: ar.build.map((text) => ({ text })), tools: ar.tools.map((text) => ({ text })), proof: ar.proof.map(([label, url]) => ({ label, url })) })) })),
        everyProjectHeading: SP.everyHeading,
        everyProject: SP.every.map((e) => ({ title: e.title, text: e.text, link: 'link' in e ? e.link : undefined })),
      },
      { blockType: 'waysToWork', pill: SP.ways.pill, heading: SP.ways.heading, items: SP.ways.items },
    ],
  }
  for (const pg of [home, about, servicesPage, projectsPage, contact]) await upsert(payload, 'pages', 'slug', pg.slug, pg, true)

  /* Legal pages: DRAFTS (contain [brackets] a lawyer must fill in). Created once, never overwritten, never public until published. */
  const legalDoc = (L: typeof PRIVACY) => doc(para(L.updated), ...L.sections.flatMap(([title, paras, items]) => [
    ...(title ? [h(title)] : []),
    ...paras.map((t) => para(t)),
    ...(items?.length ? [ul(items)] : []),
  ]))
  for (const [slug, L] of [['privacy', PRIVACY], ['terms', TERMS]] as const) {
    const have = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, draft: true, overrideAccess: true, depth: 0 })
    if (!have.docs[0]) {
      await payload.create({
        collection: 'pages', draft: true, overrideAccess: true,
        data: { title: L.title, slug, _status: 'draft', meta: { title: `${L.title} | OuterVerse` }, layout: [{ blockType: 'pageHeader', pill: 'Legal', heading: L.title }, { blockType: 'richText', content: legalDoc(L) }] } as any,
      })
    }
  }

  /* The old newsletter post ends mid-sentence: take it offline until it's finished. */
  const posts = await payload.find({ collection: 'posts', limit: 50, draft: false, overrideAccess: true, depth: 0 })
  for (const po of posts.docs) {
    if (String(po.content).trimEnd().endsWith(':') && (po as any)._status === 'published') {
      await payload.update({ collection: 'posts', id: po.id, data: { _status: 'draft' } as any, draft: true, overrideAccess: true } as any)
    }
  }

  /* Text fixes on imported project pages. */
  const FIXES: [RegExp, string][] = [
    [/\s*\[confirm\]/g, ''],
    [/another business single call/g, "another business's single call"],
    [/its plan free slots/g, "its plan's free slots"],
    [/Each carrier format/g, "Each carrier's format"],
  ]
  const fixText = (v: string) => FIXES.reduce((acc, [re, to]) => acc.replace(re, to), v)
  const prj = await payload.find({ collection: 'projects', limit: 200, depth: 0, overrideAccess: true })
  for (const pr of prj.docs as any[]) {
    const next = JSON.parse(JSON.stringify(pr), (_k, v) => (typeof v === 'string' ? fixText(v) : v))
    if (JSON.stringify(next) !== JSON.stringify(pr)) {
      await payload.update({ collection: 'projects', id: pr.id, data: { atAGlance: next.atAGlance, whatWeBuilt: next.whatWeBuilt, hardProblems: next.hardProblems, results: next.results, challenge: next.challenge, howItWorks: next.howItWorks, summary: next.summary } as any, overrideAccess: true })
    }
  }


  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'OuterVerse', logo, showLoader: true,
      nav: [{ label: 'About', url: '/about' }, { label: 'Services', url: '/services' }, { label: 'Work', url: '/projects' }, { label: 'Insights', url: '/blog' }, { label: 'Contact', url: '/contact' }],
      headerButtonLabel: 'Book a free call', headerButtonUrl: '/contact',
      email: SITE.contact.email, phone: SITE.contact.phone, location: SITE.contact.addresses.join(' • '),
      socials: [],
      footerHeading: SITE.footer.heading, footerText: SITE.footer.text, footerButtonLabel: SITE.contact.email, footerButtonUrl: `mailto:${SITE.contact.email}`,
      ribbonImages: cover.slice(0, 8), bigText: 'OuterVerse',
      footerLocations: LOCATIONS.items.map((l) => ({ city: l.city, country: l.country, flag: l.flag, landmark: l.landmark })) as any,
      footerLinks: [{ label: 'About', url: '/about' }, { label: 'Services', url: '/services' }, { label: 'Work', url: '/projects' }, { label: 'Insights', url: '/blog' }, { label: 'Contact', url: '/contact' }, { label: 'LinkedIn', url: SITE.contact.linkedin }],
      copyright: `© ${new Date().getFullYear()} OuterVerse. All rights reserved.`,
      defaultTitle: HOME.title, defaultDescription: HOME.description, shareImage: cover[0],
    },
  })
}

/**
 * Run the whole import. Returns `done: false` if the time budget ran out; call again to continue.
 */
export async function importLegacy(payload: Payload, opts: { budgetMs?: number; log?: (m: string) => void } = {}) {
  const c: Ctx = { payload, deadline: Date.now() + (opts.budgetMs ?? 8 * 60 * 1000), media: await loadMediaIndex(payload), log: opts.log || (() => {}) }
  const projects = await importProjects(c)
  if (!projects.done) return { done: false as const, message: `Importing projects and images… (${Object.keys(projects.ids).length} done)` }
  await importTestimonials(c)
  await importPosts(c)
  await importContent(c, projects.images, projects.ids)
  return { done: true as const, message: 'Done. Your site now has all its content.' }
}
