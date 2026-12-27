/**
 * Brings a database up to date with pages and settings that used to be written in code, without touching
 * anything an editor has already changed. Safe to run any number of times:  npm run sync:content
 *
 *  - Pages → Products (the product library), if there is no "products" page.
 *  - Pages → Privacy, Terms, Cookies and Data deletion with their full wording, if missing or still the old
 *    placeholder drafts. Data deletion is not in the menus, as on the old site: Meta and the privacy policy link to it.
 *  - Site settings: legal contact and 404 wording if empty; Products and the policies in the menus;
 *    links to the removed /blog dropped; the footer button labelled instead of showing the email twice.
 */
import type { Payload } from 'payload'
import { LEGAL, LEGAL_CONTACT, type LegalSlug } from './legacy/legal'

type Link = { label: string; url: string; id?: string | null }

const PRODUCTS_PAGE = {
  title: 'Products',
  slug: 'products',
  meta: {
    title: 'Autoverse products',
    description: 'Autoverse by OuterVerse: AutoCall, AutoTalk and AutoLead for AI voice agents, chat automation and CRM.',
  },
  layout: [{ blockType: 'productLibrary', name: 'Autoverse', intro: 'One library for your calls, chats and leads.' }],
}

const legalLayout = (slug: LegalSlug) => {
  const L = LEGAL[slug]
  return [{
    blockType: 'legalDocument',
    title: L.title,
    style: slug === 'data-deletion' ? 'deletion' : slug,
    updated: L.updated,
    intro: L.intro,
    sections: L.sections.map((s) => ({ title: s.title, paragraphs: s.text.map((text) => ({ text })) })),
  }]
}

/** Insert `link` after the link to `after` (or at the end) unless its URL is already there. */
function withLink(links: Link[], link: Link, after?: string): Link[] {
  if (links.some((l) => l.url === link.url)) return links
  const at = after ? links.findIndex((l) => l.url === after) : -1
  return at < 0 ? [...links, link] : [...links.slice(0, at + 1), link, ...links.slice(at + 1)]
}

export async function syncSiteStructure(payload: Payload, log: (m: string) => void = () => {}) {
  const findPage = async (slug: string) =>
    (await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, overrideAccess: true })).docs[0] as any

  if (!(await findPage('products'))) {
    await payload.create({ collection: 'pages', data: { ...PRODUCTS_PAGE, _status: 'published' } as any, overrideAccess: true })
    log('created page: Products')
  }

  for (const slug of ['privacy', 'terms', 'cookies', 'data-deletion'] as const) {
    const page = await findPage(slug)
    const data = { title: LEGAL[slug].title, slug, meta: { title: LEGAL[slug].title }, layout: legalLayout(slug), _status: 'published' } as any
    if (!page) {
      await payload.create({ collection: 'pages', data, overrideAccess: true })
      log(`created page: ${LEGAL[slug].title}`)
    } else if (!(page.layout || []).some((b: any) => b.blockType === 'legalDocument')) {
      // The first import made placeholder drafts with [brackets]; the approved wording replaces them.
      await payload.update({ collection: 'pages', id: page.id, data, overrideAccess: true })
      log(`filled page: ${LEGAL[slug].title}`)
    }
  }

  const s: any = await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })
  const patch: Record<string, unknown> = {}

  if (!s.legalContact?.name && !s.legalContact?.address) patch.legalContact = { ...LEGAL_CONTACT }
  if (!s.notFound?.heading) {
    patch.notFound = { heading: 'This page drifted out of orbit.', text: 'The link may be old, or the page may have moved.', buttonLabel: 'Back to home' }
  }

  const clean = (links: Link[] = []) => links.map(({ label, url }) => ({ label, url }))
  let nav = clean(s.nav).filter((l) => l.url !== '/blog')
  nav = withLink(nav, { label: 'Products', url: '/products' }, '/services')
  let foot = clean(s.footerLinks).filter((l) => l.url !== '/blog')
  foot = withLink(foot, { label: 'Products', url: '/products' }, '/services')
  for (const [label, url] of [['Privacy', '/privacy'], ['Terms', '/terms'], ['Cookies', '/cookies']]) foot = withLink(foot, { label, url })
  if (JSON.stringify(nav) !== JSON.stringify(clean(s.nav))) patch.nav = nav
  if (JSON.stringify(foot) !== JSON.stringify(clean(s.footerLinks))) patch.footerLinks = foot

  // The footer already shows the email next to its button, so the button gets a label and a page to go to.
  if (!s.footerButtonLabel || String(s.footerButtonLabel).includes('@')) patch.footerButtonLabel = 'Start a project'
  if (!s.footerButtonUrl || String(s.footerButtonUrl).startsWith('mailto:')) patch.footerButtonUrl = s.headerButtonUrl || '/contact'

  if (Object.keys(patch).length) {
    await payload.updateGlobal({ slug: 'site-settings', data: patch as any, overrideAccess: true })
    log(`updated site settings: ${Object.keys(patch).join(', ')}`)
  }
}
