import { practiceMeta } from '@/lib/practice'
import { ServiceIcon } from './ServiceIcon'

/** The card cover for a project: a calm themed tile with the practice icon. Real screenshots appear only on the project's own page. */
export function ProjectCover({ practice, status, tall }: { practice?: string | null; status?: string | null; tall?: boolean }) {
  const m = practiceMeta(practice)
  return (
    <div className={`pcv pcv-${m.tone}${tall ? ' tall' : ''}`} aria-hidden="true">
      <span className="pcv-ico"><ServiceIcon name={m.icon} size={tall ? 34 : 30} /></span>
      <span className="pcv-tag">{practice}</span>
      {status && <span className="fw-status"><i />{status}</span>}
    </div>
  )
}
