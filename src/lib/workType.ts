export type WorkTypeId = 'ai' | 'websites' | 'mobile' | 'software' | 'design'

/** The Work page's sections, in the order they appear. */
export const WORK_TYPES: { id: WorkTypeId; name: string; text: string }[] = [
  { id: 'ai', name: 'AI', text: 'Voice agents, generative AI, computer vision and machine learning.' },
  { id: 'websites', name: 'Websites', text: 'Brand sites, online stores and web dashboards.' },
  { id: 'mobile', name: 'Mobile apps', text: 'iOS and Android apps, native and cross-platform.' },
  { id: 'software', name: 'Business software', text: 'CRM, POS and the systems that run daily operations.' },
  { id: 'design', name: 'UI/UX design', text: 'Product design, from research to final screens.' },
]

/** Which section a project belongs to, from the category, practice and title set in the CMS. */
export function workType(p: { title: string; category?: string | null; practice?: string | null }): WorkTypeId {
  const c = `${p.category || ''} ${p.practice || ''}`.toLowerCase()
  if (/ui_ux|ui\/ux|design/.test(c)) return 'design'
  if (/mobile/.test(c)) return 'mobile'
  if (/\bai\b|_ai\b|agentic|voice|vision|\bcv\b|\bml\b|machine/.test(c)) return 'ai'
  if (/front|web/.test(c) || /website|storefront/i.test(p.title)) return 'websites'
  return 'software'
}
