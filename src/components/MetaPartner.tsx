import { META_PARTNER } from '@/lib/metaPartner'

/** A message's two ticks: sent, delivered, then read. */
const Ticks = () => (
  <svg className="mp-ticks" viewBox="0 0 58 36" aria-hidden="true">
    <path pathLength={1} d="M4 20 14 31 36 5" />
    <path pathLength={1} d="M25 29 27 31 53 5" />
  </svg>
)

/** Small line for products that run on Meta's platform. */
export const MetaLine = ({ className = '' }: { className?: string }) => (
  <span className={`mp-line ${className}`}><Ticks />{META_PARTNER.label}</span>
)

/** Home page: Meta and OuterVerse, connected, and one line. */
export function MetaPartner() {
  return (
    <section className="mp">
      <div className="wrap mp-in" data-reveal>
        <div className="mp-duo">
          <img src="/meta-mark.svg" alt="Meta" width={300} height={200} />
          <svg className="mp-swap" viewBox="0 0 48 48" aria-hidden="true">
            <path pathLength={1} d="M6 23v-4a7 7 0 0 1 7-7h28M33 4l8 8-8 8" />
            <path pathLength={1} d="M42 25v4a7 7 0 0 1-7 7H7M15 28l-8 8 8 8" />
          </svg>
          <img src="/logo-mark.png" alt="OuterVerse" width={240} height={163} />
        </div>
        <h2>{META_PARTNER.heading}</h2>
      </div>
    </section>
  )
}
