import { mediaAlt, mediaUrl } from '@/lib/payload'
import { SmartLink, flagIcons } from '../ui'
import type { BlockOf } from './types'

export function Process({ block }: { block: BlockOf<'process'> }) {
  return (
    <section className="process">
      {(block.rows || []).map((r, i) => (
        <div className="prow" key={i}>
          <div className="p-left">
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <div className="p-head">
              <h3 data-reveal>{r.lightText} {r.boldText && <strong>{r.boldText}</strong>}</h3>
              <svg className="p-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 6l12 12M18 8v10H8" /></svg>
            </div>
            <div className="p-body">
              {r.text && <p>{r.text}</p>}
              {r.button?.label && <SmartLink href={r.button.url} className="btn btn-k">{r.button.label}</SmartLink>}
            </div>
          </div>
          <div className="p-right">
            <div className="p-media" data-par="70">
              <div className="p-img"><img src={mediaUrl(r.image, 'large')} alt={mediaAlt(r.image)} data-par-in="-40" /></div>
            </div>
            {r.flagText && (
              <div className="flag" data-par="160">
                <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{flagIcons[r.flagIcon || 'search']}</svg>
                <span>{r.flagText}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  )
}
