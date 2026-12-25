import { SERVICE_ICONS } from '../ServiceIcon'
import { LiveArt } from './LiveArt'
import { mv } from './motion'

const INK = 'currentColor'
const ACCENT = 'var(--ww-accent)'
const CUT = 'var(--ww-cut)'

const Icon = ({ n, x, y, s, line, w = 2 }: { n: string; x: number; y: number; s: number; line: string; w?: number }) => (
  <path transform={`translate(${x - s / 2} ${y - s / 2}) scale(${s / 24})`} d={SERVICE_ICONS[n].d} stroke={line} strokeWidth={(w * 24) / s} strokeLinecap="round" strokeLinejoin="round" />
)

/** Gear outline around 0,0 with its first tooth pointing right, turned by `turn` degrees. */
function gear(teeth: number, pitch: number, turn: number) {
  const step = (Math.PI * 2) / teeth
  const at = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const a = i * step + (turn * Math.PI) / 180
    d += `${i ? 'L' : 'M'}${at(pitch - 4.5, a - step * 0.3)}L${at(pitch + 4, a - step * 0.16)}L${at(pitch + 4, a + step * 0.16)}L${at(pitch - 4.5, a + step * 0.3)}`
  }
  return `${d}Z`
}

/* Three gears that really mesh: 12, 8 and 8 teeth, so the small ones turn 1.5 times as fast. */
const GEARS = [
  { x: 46, y: 72, d: gear(12, 36, 0), hub: 21, icon: 'chart', s: 22, t: 18, fill: INK, back: false },
  { x: 98, y: 42, d: gear(8, 24, 37.5), hub: 13.5, icon: 'frontend', s: 16, t: 12, fill: ACCENT, back: true },
  { x: 136.1, y: 71.2, d: gear(8, 24, 15), hub: 13.5, icon: 'devops', s: 17, t: 12, fill: INK, back: false },
]

const Check = ({ x, y, d, line = CUT }: { x: number; y: number; d: number; line?: string }) => (
  <path className="sc-draw" style={mv({ d })} pathLength={1} d={`M${x - 5.5} ${y + 0.5}L${x - 1.5} ${y + 4.5}L${x + 6} ${y - 4.5}`} stroke={line} strokeWidth="3" strokeLinejoin="round" />
)

const SHIELD = 'M52 8L96 24V60C96 88 77 108 52 116C27 108 8 88 8 60V24Z'

const ART: Record<string, () => React.ReactNode> = {
  /* Roadmap, build and run, turning together. */
  'tech-partner': () => (
    <>
      {GEARS.map((g) => (
        <g key={g.icon} transform={`translate(${g.x} ${g.y})`}>
          <path className={`sc-turn${g.back ? ' back' : ''}`} style={mv({ t: g.t })} d={g.d} fill={g.fill} stroke={g.fill} strokeWidth="2" strokeLinejoin="round" />
          <circle r={g.hub} fill={CUT} />
          <Icon n={g.icon} x={0} y={0} s={g.s} line={g.fill} />
        </g>
      ))}
    </>
  ),

  /* Milestones get ticked off, then the flag goes up. */
  'fixed-scope-project': () => (
    <>
      <path d="M14 104H176" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity=".32" />
      <path className="sc-draw long" pathLength={1} d="M14 104H168" stroke={INK} strokeWidth="6" />
      {[14, 62, 110].map((x, i) => (
        <g key={x}>
          <rect x={x - 13} y="91" width="26" height="26" rx="8" fill={CUT} stroke={INK} strokeWidth="3" />
          <g className="sc-pop" style={mv({ d: 0.1 + i * 0.7 })}><rect x={x - 13} y="91" width="26" height="26" rx="8" fill={INK} /></g>
          <Check x={x} y={104} d={0.25 + i * 0.7} />
        </g>
      ))}
      <g className="sc-hoist">
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} className="sc-wave" style={mv({ d: i * 0.07 - 2, t: 1.6 })} x={164 + i * 3} y="20" width="5" height="36" fill={INK} />
        ))}
      </g>
      <path d="M162 14V110" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    </>
  ),

  /* Each engineer ships their part. */
  'dedicated-team': () => (
    <>
      {[{ x: 32, n: 'frontend', d: 0 }, { x: 160, n: 'chart', d: 3 }, { x: 96, n: 'design', d: 1.5 }].map(({ x, n, d }) => {
        const lead = x === 96
        return (
          <g key={x}>
            <g className="sc-tile" style={mv({ d, t: 4.5 })}>
              <circle cx={x} cy={lead ? 62 : 68} r={lead ? 15 : 13} fill={lead ? ACCENT : INK} opacity={lead ? 1 : 0.62} />
              <path d={lead ? 'M66 122C66 98 78 82 96 82S126 98 126 122Z' : `M${x - 26} 122C${x - 26} 101 ${x - 15} 86 ${x} 86S${x + 26} 101 ${x + 26} 122Z`} fill={INK} opacity={lead ? 1 : 0.62} stroke={lead ? CUT : 'none'} strokeWidth="4" />
            </g>
            <g className="sc-bubble" style={mv({ d, t: 4.5 })}>
              <path d={`M${x - 17} 4H${x + 17}Q${x + 23} 4 ${x + 23} 10V29Q${x + 23} 35 ${x + 17} 35H${x + 5}L${x} 41L${x - 5} 35H${x - 17}Q${x - 23} 35 ${x - 23} 29V10Q${x - 23} 4 ${x - 17} 4Z`} fill={lead ? ACCENT : INK} />
              <Icon n={n} x={x} y={19.5} s={20} line={CUT} w={2.2} />
            </g>
          </g>
        )
      })}
    </>
  ),

  /* Same product, different brand on it. */
  'white-label-partner': () => (
    <>
      <rect className="sc-peek" x="6" y="26" width="140" height="92" rx="13" fill={INK} opacity=".22" />
      <rect x="22" y="8" width="150" height="100" rx="13" fill={INK} />
      <clipPath id="wa-brand"><rect x="32" y="16" width="130" height="32" /></clipPath>
      <g clipPath="url(#wa-brand)">
        <g className="sc-brand">
          {[
            ['M48 21L60 43H36Z', 66],
            ['M48 20L60 32L48 44L36 32Z', 48],
            ['M37 21H59V32A11 11 0 0 1 37 32Z', 78],
            ['M48 21L60 43H36Z', 66],
          ].map(([d, w], i) => (
            <g key={i} transform={`translate(0 ${i * 40})`}>
              <path d={d as string} fill={ACCENT} stroke={ACCENT} strokeWidth="3" strokeLinejoin="round" />
              <rect x="70" y="27" width={w} height="10" rx="5" fill={CUT} />
            </g>
          ))}
        </g>
      </g>
      <path d="M36 56H158" stroke={CUT} strokeWidth="2" opacity=".25" />
      <path d="M38 70H88M38 82H74" stroke={CUT} strokeWidth="6" strokeLinecap="round" opacity=".55" />
      {[104, 118, 132, 146].map((x, i) => (
        <rect key={x} className="sc-bar" style={mv({ d: i * 0.15, t: 2 })} x={x} y={[80, 72, 76, 66][i]} width="9" height={[18, 26, 22, 32][i]} rx="2" fill={CUT} opacity=".8" />
      ))}
    </>
  ),

  /* A live pulse, and the checks that keep passing. */
  'support-maintenance': () => (
    <>
      <path className="sc-halo" d={SHIELD} stroke={INK} strokeWidth="2" />
      <path className="sc-halo" style={mv({ d: 1.2 })} d={SHIELD} stroke={INK} strokeWidth="2" />
      <path d={SHIELD} fill={INK} />
      <clipPath id="wa-shield"><path d={SHIELD} /></clipPath>
      <g clipPath="url(#wa-shield)">
        <path className="sc-ecg" d={[0, 1, 2].map((i) => `${i ? 'L' : 'M'}${i * 88 + 4} 62H${i * 88 + 28}L${i * 88 + 37} 40L${i * 88 + 50} 84L${i * 88 + 60} 54L${i * 88 + 66} 62H${i * 88 + 92}`).join('')} stroke={ACCENT} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {[24, 62, 100].map((y, i) => (
        <g key={y}>
          <rect x="122" y={y - 12} width="24" height="24" rx="7" stroke={INK} strokeWidth="2.5" opacity=".45" />
          <g className="sc-pop" style={mv({ d: 0.2 + i * 0.8 })}><rect x="121" y={y - 13} width="26" height="26" rx="8" fill={ACCENT} /></g>
          <Check x={134} y={y} d={0.35 + i * 0.8} line={INK} />
          <rect x="158" y={y - 4} width={[58, 42, 50][i]} height="8" rx="4" fill={INK} opacity=".45" />
        </g>
      ))}
    </>
  ),
}

/** Fallback for ways of working added later in the CMS. */
const Default = () => (
  <g transform="translate(60 62)">
    <path className="sc-spark" d="M0-54Q8-8 54 0Q8 8 0 54Q-8 8-54 0Q-8-8 0-54Z" fill={INK} />
  </g>
)

/** Animated illustration for each "ways to work" card. */
export function WaysArt({ slug }: { slug: string }) {
  return <LiveArt className="ww-art" viewBox="0 0 220 126">{(ART[slug] || Default)()}</LiveArt>
}
