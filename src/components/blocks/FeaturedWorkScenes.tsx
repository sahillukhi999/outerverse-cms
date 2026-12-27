import React from 'react'

/**
 * Drawn, animated covers for projects without screenshots. Same language as the voice and X-ray art:
 * dark plate, orange accent, a central board and two side cards that slide in with --p (scroll progress).
 * Figures come from each project's own results; everything else is illustrative. No real people or data.
 */

const d = (s: number) => ({ ['--d' as string]: `${s.toFixed(2)}s` }) as React.CSSProperties

function Wing({ side, k, value, note, big }: { side: 'left' | 'right'; k: string; value: string; note?: string; big?: boolean }) {
  return (
    <div className={`fwa-voice-wing is-${side}`}>
      <span className="fwa-chip-k">{k}</span>
      <strong className={big ? 'fwa-calls-num' : undefined}>{value}</strong>
      {note && <small>{note}</small>}
    </div>
  )
}

function Scene({ name, left, right, children }: { name: string; left: React.ReactNode; right: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={`fwa fwa-scene fwa-scene-${name}`} aria-hidden="true">
      <div className="fwa-grid-bg" />
      <div className="fwa-glow fwa-voice-glow" />
      {children}
      {left}
      {right}
    </div>
  )
}

function Board({ live, label, right, children, className = '' }: { live: string; label: string; right?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`fwa-board ${className}`}>
      <div className="fwa-board-head">
        <span className="fwa-live"><i />{live}</span>
        <span>{label}</span>
        {right && <span className="fwa-board-right">{right}</span>}
      </div>
      {children}
    </div>
  )
}

/* ---------- Call analytics ---------- */

const CALL_HOURS = [18, 26, 41, 58, 72, 66, 54, 61, 79, 92, 84, 63, 47, 31]
const RESOLVED = [52, 55, 58, 61, 63, 62, 66, 68, 70, 71, 73, 72, 74, 76]

function CallAnalytics() {
  const w = 640, h = 220, gap = w / CALL_HOURS.length
  const line = RESOLVED.map((v, i) => `${i ? 'L' : 'M'}${(i + 0.5) * gap} ${h - (v / 100) * h}`).join(' ')
  return (
    <Scene
      name="calls"
      left={<Wing side="left" k="Calls today" value="1,284" note="Avg handle time 2m 41s" big />}
      right={<Wing side="right" k="Resolved by AI" value="76%" note="Sentiment trending up" big />}
    >
      <div className="fwa-board fwa-calls-board">
        <div className="fwa-board-head fwa-calls-head">
          <span className="fwa-live"><i />Today</span>
          <span>Calls per hour</span>
          <span className="fwa-board-right fwa-calls-key"><i />Resolved by AI</span>
        </div>
        <svg className="fwa-calls-chart" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" fill="none">
          {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" x2={w} y1={h * y} y2={h * y} stroke="rgba(255,255,255,0.07)" />)}
          {CALL_HOURS.map((v, i) => (
            <rect key={i} className={`fwa-calls-bar${v > 75 ? ' is-hot' : ''}`} x={i * gap + gap * 0.2} y={h - (v / 100) * h} width={gap * 0.6} height={(v / 100) * h} rx="3" style={d(i * 0.07)} />
          ))}
          <path className="fwa-calls-line" d={line} pathLength={1} />
          <circle className="fwa-calls-dot" cx={(RESOLVED.length - 0.5) * gap} cy={h - (RESOLVED[RESOLVED.length - 1] / 100) * h} r="5" />
        </svg>
        <div className="fwa-calls-axis"><span>09:00</span><span>13:00</span><span>17:00</span><span>22:00</span></div>
      </div>
    </Scene>
  )
}

/* ---------- POS & inventory ---------- */

const BARCODE = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2]
const TILL = [
  ['Notebook A5', '× 2', '₹240'],
  ['Ceramic mug', '× 1', '₹450'],
  ['Desk lamp', '× 1', '₹1,150'],
]

const BAR_GAP = 0.8
const BARCODE_W = BARCODE.reduce((a, b) => a + b + BAR_GAP, 0) - BAR_GAP
/** Each bar's left edge, worked out once. */
const BAR_X = BARCODE.map((_, i) => BARCODE.slice(0, i).reduce((a, b) => a + b + BAR_GAP, 0))

function Pos() {
  return (
    <Scene
      name="pos"
      left={<Wing side="left" k="Checkout" value="40% faster" note="Barcode billing at the till" big />}
      right={<Wing side="right" k="Inventory accuracy" value="99.8%" note="Stock synced across stores" big />}
    >
      <Board live="Till 02" label="Checkout" right="3 stores in sync">
        <div className="fwa-pos-scan">
          <svg viewBox={`0 0 ${BARCODE_W} 40`} preserveAspectRatio="none">
            {BARCODE.map((wd, i) => <rect key={i} x={BAR_X[i]} y="0" width={wd} height="40" fill="rgba(255,255,255,0.82)" />)}
          </svg>
          <i className="fwa-pos-beam" />
        </div>
        <ul className="fwa-pos-lines">
          {TILL.map(([name, qty, price], i) => (
            <li key={name} style={d(0.6 + i * 0.7)}><span>{name}</span><span>{qty}</span><b>{price}</b></li>
          ))}
        </ul>
        <div className="fwa-pos-total"><span>Total</span><b>₹1,840</b></div>
        <div className="fwa-pos-stores">
          {[['Surat', 82], ['Store B', 64], ['Store C', 71]].map(([s, v], i) => (
            <div key={s as string}><span>{s}</span><i><em style={{ width: `${v}%`, ...d(i * 0.4) }} /></i></div>
          ))}
        </div>
      </Board>
    </Scene>
  )
}

/* ---------- Financial analytics ---------- */

const CANDLES: [number, number, number, number][] = [
  [52, 58, 49, 60], [58, 55, 53, 61], [55, 61, 54, 63], [61, 66, 59, 68], [66, 63, 61, 69], [63, 68, 62, 71],
  [68, 72, 66, 75], [72, 69, 67, 74], [69, 74, 68, 77], [74, 79, 72, 82], [79, 76, 74, 81], [76, 81, 75, 84],
  [81, 85, 79, 88], [85, 83, 80, 87], [83, 88, 82, 91], [88, 92, 86, 95],
]

function Finance() {
  const w = 520, h = 180, gap = w / CANDLES.length
  const y = (v: number) => h - ((v - 45) / 55) * h
  const avg = CANDLES.map((c, i) => `${i ? 'L' : 'M'}${(i + 0.5) * gap} ${y((c[0] + c[1]) / 2 - 2)}`).join(' ')
  return (
    <Scene
      name="fin"
      left={<Wing side="left" k="Batch job · 02:00" value="Portfolio report ready" note="Generated and sent automatically" />}
      right={<Wing side="right" k="Access" value="Role-based" note="Every change in the audit log" />}
    >
      <Board live="Screen" label="Market screener" right="Daily">
        <div className="fwa-fin-filters">
          {['P/E < 18', 'Volume > 1M', 'Sector · IT', 'Momentum ↑'].map((f, i) => <span key={f} style={d(i * 0.5)}>{f}</span>)}
        </div>
        <svg className="fwa-fin-chart" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" fill="none">
          {[0.33, 0.66].map((t) => <line key={t} x1="0" x2={w} y1={h * t} y2={h * t} stroke="rgba(255,255,255,0.07)" />)}
          {CANDLES.map(([o, c, lo, hi], i) => {
            const up = c >= o, cx = (i + 0.5) * gap
            return (
              <g key={i} className="fwa-fin-candle" style={d(i * 0.08)}>
                <line x1={cx} x2={cx} y1={y(hi)} y2={y(lo)} stroke={up ? '#f26004' : 'rgba(255,255,255,0.5)'} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
                <rect x={cx - gap * 0.26} width={gap * 0.52} y={y(Math.max(o, c))} height={Math.max(2, Math.abs(y(o) - y(c)))} fill={up ? '#f26004' : 'rgba(255,255,255,0.35)'} rx="1.5" />
              </g>
            )
          })}
          <path className="fwa-calls-line" d={avg} pathLength={1} />
        </svg>
      </Board>
    </Scene>
  )
}

/* ---------- School admin ---------- */

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const TIMETABLE = [
  ['Maths', 'Science', 'English', 'Maths', 'Art'],
  ['English', 'Maths', 'History', 'Science', 'Maths'],
  ['Science', 'Sports', 'Maths', 'English', 'Music'],
  ['History', 'English', 'Science', 'Art', 'English'],
]
const TONE: Record<string, string> = { Maths: 'o', Science: 'w', English: 'g', History: 'g', Art: 'w', Sports: 'o', Music: 'g' }

function School() {
  return (
    <Scene
      name="school"
      left={<Wing side="left" k="Bulk import" value="486 student records" note="From one spreadsheet" />}
      right={<Wing side="right" k="Admin workflows" value="12" note="In one dashboard" big />}
    >
      <Board live="Term 2" label="Timetable · Grade 7" right="Week 6">
        <div className="fwa-tt">
          <span />
          {DAYS.map((x) => <b key={x}>{x}</b>)}
          {TIMETABLE.map((row, r) => (
            <React.Fragment key={r}>
              <em>P{r + 1}</em>
              {row.map((s, c) => <span key={c} className={`t-${TONE[s]}${r === 2 && c === 3 ? ' is-moved' : ''}`} style={d((r * 5 + c) * 0.09)}>{s}</span>)}
            </React.Fragment>
          ))}
        </div>
      </Board>
    </Scene>
  )
}

/* ---------- E-commerce storefront ---------- */

function Store() {
  return (
    <Scene
      name="store"
      left={<Wing side="left" k="Built on" value="Shopify" note="Custom sections in Liquid" />}
      right={<Wing side="right" k="Performance" value="A" note="Fast pages, easier discovery" big />}
    >
      <Board live="Live" label="New arrivals" right="Cart · 2">
        <div className="fwa-store">
          {[['Linen shirt', '₹1,499', 'a'], ['Canvas tote', '₹799', 'b'], ['Leather wallet', '₹1,199', 'c']].map(([n, p, t], i) => (
            <div key={n} className="fwa-store-card" style={d(i * 0.25)}>
              <div className={`fwa-store-img s-${t}`}><i /></div>
              <span>{n}</span>
              <b>{p}</b>
              <em className={i === 1 ? 'is-hot' : undefined}>Add to cart</em>
            </div>
          ))}
        </div>
      </Board>
    </Scene>
  )
}

/* ---------- Wall defect classification ---------- */

const CLASSES: [string, number][] = [['Crack', 0.89], ['Spalling', 0.06], ['Stain', 0.03], ['Clean', 0.02]]

function WallDefect() {
  return (
    <Scene
      name="wall"
      left={<Wing side="left" k="Model" value="InceptionV3" note="Transfer learning, augmented data" />}
      right={<Wing side="right" k="Inspection report" value="Drafted by AI" note="Defect, severity and next step" />}
    >
      <Board live="Inspect" label="Surface scan · Block C" right="Image 14 / 60" className="fwa-wall-board">
        <div className="fwa-wall">
          <svg viewBox="0 0 300 170" preserveAspectRatio="none" fill="none">
            <rect width="300" height="170" fill="#2a2522" />
            {Array.from({ length: 7 }).map((_, r) => (
              <line key={r} x1="0" x2="300" y1={r * 26 + 10} y2={r * 26 + 10} stroke="rgba(255,255,255,0.05)" />
            ))}
            {[[40, 30], [210, 120], [120, 140], [260, 40], [70, 110]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="2" fill="rgba(0,0,0,0.35)" />)}
            <path className="fwa-wall-crack" pathLength={1} d="M150 18 L144 42 L156 61 L147 83 L160 104 L151 126 L158 150" stroke="#0b0908" strokeWidth="2.4" strokeLinejoin="round" />
            <path className="fwa-wall-crack" pathLength={1} d="M156 61 L171 70 L176 88" stroke="#0b0908" strokeWidth="1.4" />
          </svg>
          <div className="fwa-vision-box fwa-wall-box"><span className="fwa-box-tag">Crack · 0.89</span><i className="c tl" /><i className="c tr" /><i className="c bl" /><i className="c br" /></div>
        </div>
        <div className="fwa-wall-classes">
          {CLASSES.map(([n, v], i) => (
            <div key={n}><span>{n}</span><i><em className={i === 0 ? 'is-hot' : undefined} style={{ width: `${Math.max(v * 100, 3)}%`, ...d(i * 0.15) }} /></i><b>{v.toFixed(2)}</b></div>
          ))}
        </div>
      </Board>
    </Scene>
  )
}

/* ---------- Fall detection ---------- */

/** A pose skeleton drawn around the feet (0,0) so it can tip over. */
const BONES = [[0, -78, 0, -46], [0, -46, -9, -20], [-9, -20, -12, 0], [0, -46, 9, -20], [9, -20, 12, 0], [0, -74, -18, -56], [-18, -56, -24, -40], [0, -74, 18, -56], [18, -56, 26, -42]]
const JOINTS = [[0, -78], [0, -46], [-9, -20], [-12, 0], [9, -20], [12, 0], [-18, -56], [-24, -40], [18, -56], [26, -42]]

function Fall() {
  return (
    <Scene
      name="fall"
      left={<Wing side="left" k="Pose estimation" value="YOLOv8" note="Body keypoints, every frame" />}
      right={<Wing side="right" k="Detection score" value="92%" note="Alert sent the moment it happens" big />}
    >
      <Board live="Cam 03" label="Corridor · live" right="REC" className="fwa-fall-board">
        <div className="fwa-fall">
          <svg viewBox="0 0 300 160" fill="none">
            <line x1="0" x2="300" y1="132" y2="132" stroke="rgba(255,255,255,0.14)" />
            <line x1="40" x2="110" y1="132" y2="50" stroke="rgba(255,255,255,0.05)" />
            <line x1="260" x2="190" y1="132" y2="50" stroke="rgba(255,255,255,0.05)" />
            <g transform="translate(150 132) scale(1.25)">
              <g className="fwa-fall-body">
                <circle cx="0" cy="-88" r="9" stroke="rgba(255,255,255,0.85)" strokeWidth="1.6" />
                {BONES.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f26004" strokeWidth="2" strokeLinecap="round" />)}
                {JOINTS.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="2.4" fill="#fff" />)}
              </g>
            </g>
          </svg>
          <span className="fwa-fall-alert">Fall detected · alert sent</span>
        </div>
      </Board>
    </Scene>
  )
}

/* ---------- Headless CMS website ---------- */

const SECTIONS = ['Hero', 'Features', 'Case studies', 'Call to action']

function HeadlessCms() {
  return (
    <Scene
      name="cms"
      left={<Wing side="left" k="Content" value="Edited in the CMS" note="Pages rebuild on publish" />}
      right={<Wing side="right" k="Performance & SEO" value="95+" note="Static and server rendering" big />}
    >
      <Board live="Publish" label="Content → page" right="Next.js" className="fwa-cms-board">
        <div className="fwa-cms">
          <ol className="fwa-cms-blocks">
            {SECTIONS.map((s, i) => <li key={s} style={d(i * 0.6)}><i />{s}</li>)}
          </ol>
          <span className="fwa-cms-arrow" />
          <div className="fwa-cms-page">
            {SECTIONS.map((s, i) => <div key={s} className={`p-${i}`} style={d(0.3 + i * 0.6)} />)}
          </div>
        </div>
      </Board>
    </Scene>
  )
}

/** The scene for a project, by its slug, or null if it has none. */
export function sceneFor(slug: string): React.ReactNode | null {
  const s = slug.toLowerCase()
  if (/call-analytics|call.*dashboard/.test(s)) return <CallAnalytics />
  if (/pos-and-inventory|point-of-sale|inventory/.test(s)) return <Pos />
  if (s === 'financial-analytics-platform') return <Finance />
  if (/school/.test(s)) return <School />
  if (/storefront/.test(s)) return <Store />
  if (/wall-defect|defect-classification/.test(s)) return <WallDefect />
  if (/fall-detection/.test(s)) return <Fall />
  if (/headless-cms/.test(s)) return <HeadlessCms />
  return null
}
