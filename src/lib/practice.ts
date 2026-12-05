/** How a project's practice looks on cards (a themed cover, never a screenshot) and which filter group it belongs to. */
export type PracticeMeta = { group: 'AI & agents' | 'Software' | 'Web & mobile' | 'Design'; tone: string; icon: string }

export function practiceMeta(practice?: string | null): PracticeMeta {
  const p = (practice || '').toLowerCase()
  if (/voice/.test(p)) return { group: 'AI & agents', tone: 'peach', icon: 'agents' }
  if (/agentic/.test(p)) return { group: 'AI & agents', tone: 'lilac', icon: 'agenticOs' }
  if (/vision/.test(p)) return { group: 'AI & agents', tone: 'sky', icon: 'vision' }
  if (/machine|learning|data/.test(p)) return { group: 'AI & agents', tone: 'butter', icon: 'ml' }
  if (/\bai\b|generative|llm/.test(p)) return { group: 'AI & agents', tone: 'lilac', icon: 'ai' }
  if (/crm|operation/.test(p)) return { group: 'Software', tone: 'mint', icon: 'crm' }
  if (/erp/.test(p)) return { group: 'Software', tone: 'mint', icon: 'erp' }
  if (/mobile|app/.test(p)) return { group: 'Web & mobile', tone: 'rose', icon: 'mobile' }
  if (/front|web|site|commerce/.test(p)) return { group: 'Web & mobile', tone: 'sky', icon: 'web' }
  if (/design|ui|ux|graphic/.test(p)) return { group: 'Design', tone: 'butter', icon: 'design' }
  return { group: 'Software', tone: 'mint', icon: 'backend' }
}

export const GROUPS = ['AI & agents', 'Software', 'Web & mobile', 'Design'] as const
