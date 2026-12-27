import { ArrowUpRight, RiseLines, SmartLink } from '@/components/ui'
import { isConfigured } from '@/lib/env'
import { getSettings } from '@/lib/payload'

/** A small satellite, drawn around 0,0 so it can travel along the orbit. */
const Satellite = () => (
  <>
    <path d="M-20 0H20" stroke="#fff" strokeWidth="3" />
    <rect x="-52" y="-13" width="32" height="26" rx="3" fill="#2B2B2B" stroke="#fff" strokeWidth="2.5" />
    <rect x="20" y="-13" width="32" height="26" rx="3" fill="#2B2B2B" stroke="#fff" strokeWidth="2.5" />
    <path d="M-36-13V13M36-13V13" stroke="#fff" strokeWidth="1.5" />
    <rect x="-12" y="-17" width="24" height="34" rx="6" fill="#fff" />
    <path d="M0-17V-30" stroke="#fff" strokeWidth="2.5" />
    <circle className="nf-blink" cy="-33" r="4.5" fill="#F26004" />
  </>
)

const FALLBACK = { heading: 'This page drifted out of orbit.', text: 'The link may be old, or the page may have moved.', buttonLabel: 'Back to home' }

/** Stands alone: styles.css hides the header and footer whenever this page is shown. Wording: Site settings → 404 page. */
export default async function NotFound() {
  const nf = isConfigured ? (await getSettings().catch(() => null))?.notFound : null
  const heading = nf?.heading || FALLBACK.heading
  const text = nf?.text ?? FALLBACK.text
  const buttonLabel = nf?.buttonLabel || FALLBACK.buttonLabel
  return (
    <section className="nf">
      <svg className="nf-art" viewBox="0 0 1200 480" role="img" aria-label="404: the zero is a planet with a lost satellite circling it">
        <defs>
          <radialGradient id="nf-planet" cx=".34" cy=".28" r=".85">
            <stop offset="0" stopColor="#FF9A57" />
            <stop offset=".45" stopColor="#F26004" />
            <stop offset="1" stopColor="#8A3300" />
          </radialGradient>
        </defs>
        <g fill="#fff" className="nf-stars">
          {[[70, 90, 2.5], [180, 420, 2], [330, 40, 2], [455, 130, 1.8], [760, 60, 2.5], [905, 440, 2], [1010, 50, 2], [1130, 150, 2.6], [1165, 390, 1.8], [30, 300, 1.8]].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
        <text className="nf-four" x="205" y="378" textAnchor="middle">4</text>
        <text className="nf-four" x="995" y="378" textAnchor="middle">4</text>
        <g transform="translate(600 240) rotate(-14)">
          <path className="nf-orbit" d="M-270 0A270 74 0 0 1 270 0" />
          <g className="nf-sat back"><Satellite /></g>
          <circle r="150" fill="url(#nf-planet)" />
          <path className="nf-orbit" d="M270 0A270 74 0 0 1-270 0" />
          <g className="nf-sat front"><Satellite /></g>
        </g>
      </svg>
      <h1><RiseLines text={heading} /></h1>
      {text && <p>{text}</p>}
      <SmartLink href="/" className="btn btn-o">{buttonLabel} <ArrowUpRight /></SmartLink>
    </section>
  )
}
