import { practiceMeta } from '@/lib/practice'
import { ServiceIcon } from '../ServiceIcon'
import { sceneFor } from './FeaturedWorkScenes'

type Props = {
  slug: string
  title: string
  practice?: string | null
  status?: string | null
  imageUrl?: string
  imageAlt?: string
}

const WAVE_BARS = [
  14, 22, 30, 20, 38, 52, 32, 64, 48, 78, 58, 92, 72, 100, 82, 94, 68, 86, 54, 70, 42, 58, 30, 44,
  24, 34, 20, 26, 14,
]

/** Full-bleed studio artwork for FeaturedWork plates. Renders a framed studio mockup for uploaded CMS images, tailored dark editorial art for Voice AI, Computer Vision and the projects in FeaturedWorkScenes, and a practice-toned schematic fallback for any future project without an image. */
export function FeaturedWorkArt({ slug, title, practice, status, imageUrl, imageAlt }: Props) {
  const m = practiceMeta(practice)
  const p = (practice || '').toLowerCase()
  const s = (slug || '').toLowerCase()

  if (imageUrl) {
    return (
      <div className={`fwa fwa-photo tone-${m.tone}`} aria-hidden="true">
        <div className="fwa-grid-bg" />
        <div className="fwa-glow" />
        <div className="fwa-browser">
          <div className="fwa-browser-bar">
            <span className="fwa-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="fwa-browser-title">{title}</span>
            <span className="fwa-browser-tag">{practice || 'Case study'}</span>
          </div>
          <div className="fwa-browser-screen">
            <img src={imageUrl} alt={imageAlt || title} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    )
  }

  // Projects with their own drawn scene (see FeaturedWorkScenes).
  const scene = sceneFor(s)
  if (scene) return scene

  if (/voice/.test(p) || /voice|calling/.test(s)) {
    return (
      <div className="fwa fwa-voice" aria-hidden="true">
        <div className="fwa-glow fwa-voice-glow" />
        <svg className="fwa-voice-rings" viewBox="0 0 960 560" fill="none" preserveAspectRatio="xMidYMid slice">
          <circle cx="480" cy="280" r="118" stroke="rgba(255,255,255,0.09)" strokeDasharray="2 8" />
          <circle cx="480" cy="280" r="184" stroke="rgba(242,96,4,0.22)" />
          <circle cx="480" cy="280" r="256" stroke="rgba(255,255,255,0.06)" />
          <circle cx="480" cy="280" r="340" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 10" />
          <line x1="80" y1="280" x2="880" y2="280" stroke="rgba(255,255,255,0.07)" />
          <line x1="480" y1="20" x2="480" y2="540" stroke="rgba(255,255,255,0.05)" />
        </svg>

        <div className="fwa-voice-wing is-left">
          <span className="fwa-chip-k">Intent detected</span>
          <strong>Reschedule · Thu 14:00</strong>
          <small>Context synced mid-turn</small>
        </div>

        <div className="fwa-voice-center">
          <div className="fwa-wave">
            {WAVE_BARS.map((h, i) => (
              <span
                key={i}
                className="fwa-wave-bar"
                style={{
                  height: `${h}%`,
                  ['--d' as string]: `${(i * 0.08).toFixed(2)}s`,
                  ['--hot' as string]: Math.abs(i - 14) < 6 ? '1' : '0',
                }}
              />
            ))}
          </div>
          <div className="fwa-telemetry">
            <span className="fwa-live">
              <i />
              Live call
            </span>
            <span>02:14</span>
            <span className="fwa-sep" />
            <span>180 ms latency</span>
          </div>
        </div>

        <div className="fwa-voice-wing is-right">
          <span className="fwa-chip-k">Action executed</span>
          <strong>Calendar &amp; CRM updated</strong>
          <small>Follow-up SMS queued</small>
        </div>
      </div>
    )
  }

  if (/vision|radiograph|weld/.test(p) || /vision|radiograph|weld/.test(s)) {
    return (
      <div className="fwa fwa-vision" aria-hidden="true">
        <div className="fwa-grid-bg fwa-vision-grid" />
        <svg className="fwa-xray" viewBox="0 0 960 560" fill="none" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fwa-plate-top" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#091017" />
              <stop offset="100%" stopColor="#182736" />
            </linearGradient>
            <linearGradient id="fwa-weld-band" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b2c3b" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#86b7d8" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#1b2c3b" stopOpacity="0.4" />
            </linearGradient>
            <radialGradient id="fwa-spot" cx="50%" cy="50%" r="42%">
              <stop offset="0%" stopColor="#8cc8f2" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#8cc8f2" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="960" height="560" fill="url(#fwa-plate-top)" />
          <rect x="0" y="206" width="960" height="148" fill="#0d1722" />
          <rect x="0" y="234" width="960" height="92" fill="url(#fwa-weld-band)" />
          <rect x="0" y="0" width="960" height="560" fill="url(#fwa-spot)" />

          {/* Weld bead ripples across full width */}
          {Array.from({ length: 24 }).map((_, i) => {
            const x = 18 + i * 40
            const r = 34 + (i % 3) * 4
            return (
              <path
                key={i}
                d={`M${x} 238 Q${x + 18} 280 ${x} 322`}
                stroke="rgba(210, 232, 248, 0.24)"
                strokeWidth={i % 4 === 0 ? 1.8 : 1}
                strokeLinecap="round"
                opacity={r > 38 ? 0.8 : 0.45}
              />
            )
          })}

          {/* Subtle porosity inclusions */}
          <circle cx="448" cy="274" r="5" fill="#070c12" stroke="rgba(165,212,245,0.45)" strokeWidth="1" />
          <circle cx="476" cy="286" r="3.4" fill="#070c12" stroke="rgba(165,212,245,0.35)" strokeWidth="1" />
          <circle cx="510" cy="276" r="4.2" fill="#070c12" stroke="rgba(165,212,245,0.4)" strokeWidth="1" />
          <circle cx="290" cy="280" r="3" fill="#070c12" opacity="0.7" />
          <circle cx="672" cy="282" r="3.2" fill="#070c12" opacity="0.7" />

          {/* Calibration ruler lines */}
          {Array.from({ length: 33 }).map((_, i) => {
            const x = 32 + i * 28
            const big = i % 4 === 0
            return (
              <line
                key={i}
                x1={x}
                y1={big ? 186 : 196}
                x2={x}
                y2={204}
                stroke={big ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.14)'}
                strokeWidth="1"
              />
            )
          })}
          <line x1="0" y1="280" x2="960" y2="280" stroke="rgba(242,96,4,0.22)" strokeDasharray="6 8" />
        </svg>

        <div className="fwa-scanline" />

        <div className="fwa-vision-box is-main">
          <span className="fwa-box-tag">Porosity · 98.4%</span>
          <i className="c tl" />
          <i className="c tr" />
          <i className="c bl" />
          <i className="c br" />
        </div>

        <div className="fwa-vision-box is-left">
          <span className="fwa-box-tag is-pass">Zone A · Clear</span>
          <i className="c tl" />
          <i className="c tr" />
          <i className="c bl" />
          <i className="c br" />
        </div>

        <div className="fwa-vision-box is-right">
          <span className="fwa-box-tag is-pass">Offline · 0 cloud calls</span>
          <i className="c tl" />
          <i className="c tr" />
          <i className="c bl" />
          <i className="c br" />
        </div>
      </div>
    )
  }

  return (
    <div className={`fwa fwa-fallback tone-${m.tone}`} aria-hidden="true">
      <div className="fwa-grid-bg" />
      <div className="fwa-glow" />
      <svg className="fwa-schematic" viewBox="0 0 960 560" fill="none" preserveAspectRatio="xMidYMid slice">
        <rect x="140" y="96" width="680" height="316" stroke="rgba(255,255,255,0.08)" />
        <line x1="340" y1="96" x2="340" y2="412" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
        <line x1="620" y1="96" x2="620" y2="412" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
        <line x1="140" y1="254" x2="820" y2="254" stroke="rgba(255,255,255,0.06)" />
        <circle cx="480" cy="254" r="112" stroke="rgba(255,255,255,0.1)" />
        <circle cx="480" cy="254" r="168" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 8" />
        <circle cx="240" cy="180" r="4" fill="rgba(255,255,255,0.3)" />
        <circle cx="720" cy="328" r="4" fill="rgba(255,255,255,0.3)" />
      </svg>
      <div className="fwa-aperture">
        <ServiceIcon name={m.icon} size={36} />
      </div>
      {status && <span className="fwa-status-pill">{status}</span>}
    </div>
  )
}
