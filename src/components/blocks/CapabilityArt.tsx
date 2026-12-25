import { SERVICE_ICONS } from '../ServiceIcon'
import { LiveArt } from './LiveArt'
import { mv } from './motion'

const GUIDE = 'rgba(23,23,23,.13)'
const MUTED = 'rgba(23,23,23,.28)'
const INK = 'rgba(23,23,23,.58)'
const TOP = '#FFFFFF'
const SIDE = '#F3EEE8'
const SOFT = '#FAF8F5'
const PALE = '#FEEFE6'
const ORANGE = '#F26004'

type Kids = { children?: React.ReactNode }

/** Isometric box. x,y = centre of the top face, r = half its width, h = height. */
const Box = ({ x, y, r, h, line = INK, top = TOP, edge = line }: { x: number; y: number; r: number; h: number; line?: string; top?: string; edge?: string }) => {
  const q = r / 2
  return (
    <>
      <path d={`M${x - r} ${y}L${x} ${y + q}V${y + q + h}L${x - r} ${y + h}Z`} fill={SIDE} stroke={line} strokeWidth="1.1" strokeLinejoin="round" />
      <path d={`M${x} ${y + q}L${x + r} ${y}V${y + h}L${x} ${y + q + h}Z`} fill={TOP} stroke={line} strokeWidth="1.1" strokeLinejoin="round" />
      <path d={`M${x} ${y - q}L${x + r} ${y}L${x} ${y + q}L${x - r} ${y}Z`} fill={top} stroke={edge} strokeWidth="1.2" strokeLinejoin="round" />
    </>
  )
}

/** Upright isometric panel; children are drawn flat in its own coordinates. */
const Panel = ({ x, y, w, h, fill = TOP, line = INK, rx = 0, children }: { x: number; y: number; w: number; h: number; fill?: string; line?: string; rx?: number } & Kids) => (
  <g transform={`matrix(1 .5 0 1 ${x} ${y})`}>
    <rect width={w} height={h} rx={rx} fill={fill} stroke={line} strokeWidth="1.15" />
    {children}
  </g>
)

/** Flat isometric square lying on the floor, from its back corner; children are drawn flat in its own coordinates. */
const Floor = ({ x, y, s, fill = SOFT, line = MUTED, children }: { x: number; y: number; s: number; fill?: string; line?: string } & Kids) => (
  <g transform={`matrix(1 .5 -1 .5 ${x} ${y})`}>
    <rect width={s} height={s} fill={fill} stroke={line} strokeWidth="1" />
    {children}
  </g>
)

/** One of the site's service icons. x,y = its centre, s = its size. */
const Icon = ({ n, x, y, s, line = INK, w = 1.3, fill }: { n: string; x: number; y: number; s: number; line?: string; w?: number; fill?: string }) => (
  <path
    transform={`translate(${x - s / 2} ${y - s / 2}) scale(${s / 24})`}
    d={SERVICE_ICONS[n].d}
    fill={fill}
    stroke={line}
    strokeWidth={(w * 24) / s}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
)

/** Icon lying on the top face of a box. */
const TopIcon = ({ n, x, y, s, line }: { n: string; x: number; y: number; s: number; line?: string }) => (
  <g transform={`matrix(1 .5 -1 .5 ${x} ${y})`}><Icon n={n} x={0} y={0} s={s} line={line} /></g>
)

const Guides = () => <path d="M40 156L280 36M48 36L272 148" stroke={GUIDE} strokeWidth=".9" strokeDasharray="2 4" />

const CURSOR = 'M0 0V13L3.4 9.8L6 15.4L8.6 14.2L6 8.8H10.6Z'

/* A box that rises out of the floor: the clip hides whatever is still below its base. */
const Rise = ({ id, x, y, r, h, d, ...box }: { id: string; x: number; y: number; r: number; h: number; d: number; line?: string; top?: string; edge?: string }) => (
  <>
    <clipPath id={id}><path d={`M${x - r - 2} -40V${y + h}L${x} ${y + h + r / 2 + 1}L${x + r + 2} ${y + h}V-40Z`} /></clipPath>
    <g clipPath={`url(#${id})`}>
      <g className="sc-rise" style={mv({ d, h: h + r + 2 })}><Box x={x} y={y} r={r} h={h} {...box} /></g>
    </g>
  </>
)

const ART: Record<string, () => React.ReactNode> = {
  /* The model writes: text and an image appear on the page below it. */
  'ai-generative-ai': () => (
    <>
      <Guides />
      <Floor x={160} y={86} s={86} fill={SIDE}>
        {[[14, 74, ORANGE], [24, 64, INK], [34, 70, INK], [44, 52, INK]].map(([v, u, c], i) => (
          <path key={i} className="sc-draw" style={mv({ d: i * 0.45 })} pathLength={1} d={`M12 ${v}H${u}`} stroke={c as string} strokeWidth="2.2" />
        ))}
        <g className="sc-pop" style={mv({ d: 2 })}>
          <rect x="12" y="54" width="30" height="22" fill={PALE} stroke={ORANGE} strokeWidth="1.2" />
          <path d="M15 73L23 62L29 69L33 65L39 73Z" fill={ORANGE} />
        </g>
        <path className="sc-draw" style={mv({ d: 2.3 })} pathLength={1} d="M50 60H74" stroke={INK} strokeWidth="2.2" />
        <path className="sc-draw" style={mv({ d: 2.6 })} pathLength={1} d="M50 70H66" stroke={INK} strokeWidth="2.2" />
      </Floor>
      <path className="sc-flow" d="M112 76V112M160 92V122M208 76V112" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 5" opacity=".7" />
      <g className="sc-bob">
        <path d="M160 18L238 57L160 96L82 57Z" fill={TOP} stroke={INK} strokeWidth="1.25" />
        <path d="M238 57V61L160 100L82 61V57" stroke={MUTED} strokeWidth="1" />
        <g transform="matrix(1 .5 -1 .5 160 57)">
          <path className="sc-spark" d="M0-23Q3.4-3.4 23 0Q3.4 3.4 0 23Q-3.4 3.4-23 0Q-3.4-3.4 0-23Z" fill={ORANGE} />
          <path className="sc-pop" style={mv({ d: 0.8, t: 3 })} d="M24-24Q25-17 32-16Q25-15 24-8Q23-15 16-16Q23-17 24-24Z" fill={INK} />
          <path className="sc-pop" style={mv({ d: 1.6, t: 3 })} d="M-24 10Q-23 16-17 17Q-23 18-24 24Q-25 18-31 17Q-25 16-24 10Z" fill={INK} />
        </g>
      </g>
    </>
  ),

  /* Data grows, then the prediction line runs through it. */
  'machine-learning': () => (
    <>
      <Guides />
      <Floor x={160} y={64} s={96}><path d="M24 0V96M48 0V96M72 0V96M0 24H96M0 48H96M0 72H96" stroke={GUIDE} strokeWidth=".85" /></Floor>
      <Rise id="ca-ml-3" x={194} y={44} r={16} h={52} d={0.6} top={PALE} edge={ORANGE} />
      <Rise id="ca-ml-2" x={160} y={76} r={16} h={36} d={0.3} />
      <Rise id="ca-ml-1" x={126} y={108} r={16} h={20} d={0} />
      <path className="sc-draw" style={mv({ d: 1.4 })} pathLength={1} d="M92 118L126 102L160 70L194 38L230 16" stroke={ORANGE} strokeWidth="2" strokeLinejoin="round" />
      {[[126, 102], [160, 70], [194, 38]].map(([x, y], i) => (
        <rect key={x} className="sc-pop" style={mv({ d: 1.6 + i * 0.25 })} x={x - 3.5} y={y - 3.5} width="7" height="7" rx="1.5" fill={TOP} stroke={ORANGE} strokeWidth="1.6" />
      ))}
      <path className="sc-pop" style={mv({ d: 2.5 })} d="M220 13.5L233 14L227 25.5Z" fill={ORANGE} />
    </>
  ),

  /* Scan the part, lock on to it, light up the layers behind. */
  'deep-learning-computer-vision': () => (
    <>
      <Guides />
      <Panel x={172} y={24} w={68} h={70} fill={SIDE} line={MUTED}>
        {[[0, 0], [2, 0], [1, 1], [3, 1], [0, 2], [2, 2]].map(([c, r], i) => (
          <rect key={i} className="sc-lit" style={mv({ d: 2.4 + i * 0.18 })} x={c * 17} y={r * 23.33} width="17" height="23.33" fill={ORANGE} fillOpacity=".55" />
        ))}
        <path d="M17 0V70M34 0V70M51 0V70M0 23.3H68M0 46.6H68" stroke={GUIDE} strokeWidth=".85" />
      </Panel>
      <Panel x={130} y={46} w={68} h={70}>
        {[[14, 12], [36, 12], [14, 36], [36, 36]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x} y={y} width="19" height="21" fill={SOFT} stroke={MUTED} strokeWidth=".9" />
            <rect className="sc-lit" style={mv({ d: 1.8 + i * 0.18 })} x={x} y={y} width="19" height="21" fill={PALE} stroke={ORANGE} strokeWidth="1.2" />
          </g>
        ))}
      </Panel>
      <Panel x={80} y={66} w={72} h={74}>
        <path d="M36 18L50 26V42L36 50L22 42V26Z" fill={SIDE} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M36 26.5L43 30.5V38L36 42L29 38V30.5Z" fill={TOP} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
        <g className="sc-snap"><path d="M14 20V11H23M49 11H58V20M58 48V57H49M23 57H14V48" stroke={ORANGE} strokeWidth="2" /></g>
        <g className="sc-pop" style={mv({ d: 1.3 })}>
          <rect x="14" y="61" width="26" height="9" rx="1.5" fill={ORANGE} />
          <path d="M17 65.5L19.5 68L23.5 63.5M27 65.7H36" stroke={TOP} strokeWidth="1.3" />
        </g>
        <g className="sc-scan"><rect width="72" height="12" y="-12" fill={ORANGE} fillOpacity=".12" /><path d="M0 0H72" stroke={ORANGE} strokeWidth="1.5" /></g>
      </Panel>
    </>
  ),

  /* The agent hands a task to one tool after another. */
  'ai-agents': () => {
    const tools = [
      { x: 246, y: 62, n: 'mail' },
      { x: 232, y: 132, n: 'chart' },
      { x: 78, y: 118, n: 'database' },
      { x: 96, y: 44, n: 'chat' },
    ]
    return (
      <>
        <ellipse className="sc-flow slow" cx="160" cy="94" rx="122" ry="60" stroke={MUTED} strokeWidth="1" strokeDasharray="3 5" />
        {tools.map((t, i) => (
          <g key={t.n}>
            <path d={`M160 96L${t.x} ${t.y + 6}`} stroke={MUTED} strokeWidth="1" />
            <g className="sc-go" style={mv({ d: i * 1.5, x: t.x - 160, y: t.y + 6 - 96 })}><Box x={160} y={92} r={8} h={5} line={ORANGE} top={ORANGE} /></g>
          </g>
        ))}
        {tools.map((t, i) => (
          <g key={t.n} className="sc-tile" style={mv({ d: i * 1.5 })}>
            <Box x={t.x} y={t.y} r={27} h={8} line={MUTED} />
            <path className="sc-lit" style={mv({ d: i * 1.5 + 0.7 })} d={`M${t.x} ${t.y - 13.5}L${t.x + 27} ${t.y}L${t.x} ${t.y + 13.5}L${t.x - 27} ${t.y}Z`} fill={PALE} stroke={ORANGE} strokeWidth="1.4" />
            <TopIcon n={t.n} x={t.x} y={t.y} s={17} />
          </g>
        ))}
        <g className="sc-bob soft">
          <Box x={160} y={76} r={36} h={26} />
          <TopIcon n="agents" x={160} y={76} s={26} line={ORANGE} />
        </g>
      </>
    )
  },

  /* One window runs the task list, guarded by permissions. */
  'agentic-os': () => (
    <>
      <Guides />
      <g className="sc-fan" style={mv({ x: 14, y: -7 })}><Panel x={196} y={18} w={70} h={64} fill={SOFT} line={GUIDE} /></g>
      <g className="sc-fan" style={mv({ x: 9, y: -4.5 })}><Panel x={175} y={29} w={70} h={64} fill={SIDE} line={MUTED} /></g>
      <g className="sc-fan" style={mv({ x: 4, y: -2 })}><Panel x={154} y={40} w={70} h={64} line={MUTED} /></g>
      <Panel x={126} y={49} w={78} h={70}>
        <path d="M0 13H78M7 6.5H30" stroke={MUTED} strokeWidth="1.2" />
        <rect className="sc-rows" x="4" y="17" width="70" height="15" fill={PALE} stroke={ORANGE} strokeWidth="1.1" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 17})`}>
            <rect x="9" y="20.5" width="8" height="8" rx="1.5" fill={TOP} stroke={INK} strokeWidth="1.1" />
            <path className="sc-draw" style={mv({ d: 0.9 + i * 1.2 })} pathLength={1} d="M10.5 24.5L12.8 27L18.5 19.5" stroke={ORANGE} strokeWidth="2" />
            <path d={`M23 24.5H${[62, 54, 66][i]}`} stroke={MUTED} strokeWidth="2" />
          </g>
        ))}
      </Panel>
      <path className="sc-flow" d="M112 128L132 118" stroke={ORANGE} strokeWidth="1.4" strokeDasharray="3 5" />
      <g className="sc-bob soft">
        <Panel x={62} y={84} w={52} h={50} fill={SIDE}>
          <g className="sc-beat"><Icon n="shield" x={26} y={25} s={34} line={ORANGE} w={1.7} fill={TOP} /></g>
        </Panel>
      </g>
    </>
  ),

  /* A deal moves across the pipeline until it is won. */
  'crm-systems': () => {
    const Person = ({ u, v, line = MUTED }: { u: number; v: number; line?: string }) => (
      <g transform={`translate(${u} ${v})`}>
        <path d="M4.5 13C4.5 9.5 12 9.5 12 13M8.2 8.2A2.4 2.4 0 1 0 8.2 3.4A2.4 2.4 0 1 0 8.2 8.2Z" stroke={line} strokeWidth="1.2" />
        <path d="M15.5 6H23M15.5 10.5H20" stroke={line} strokeWidth="1.3" />
      </g>
    )
    return (
      <>
        <Guides />
        <path d="M46 84V92L160 149L274 92V84" fill={SIDE} stroke={MUTED} strokeWidth="1" />
        <Floor x={160} y={27} s={114}>
          <path d="M38 0V114M76 0V114" stroke={MUTED} strokeWidth="1" />
          <path d="M6 8H20M44 8H58M82 8H96" stroke={INK} strokeWidth="2.2" />
          {[[5, 17], [5, 41], [43, 17], [81, 17], [81, 41], [43, 88]].map(([u, v]) => (
            <g key={`${u}-${v}`}><rect x={u} y={v} width="28" height="17" fill={TOP} stroke={MUTED} strokeWidth="1" /><Person u={u} v={v} /></g>
          ))}
          <rect x="81" y="65" width="28" height="17" stroke={ORANGE} strokeWidth="1" strokeDasharray="3 3" />
        </Floor>
        <g className="sc-hop">
          <g transform="matrix(1 .5 -1 .5 160 27)">
            <g className="sc-deal">
              <rect x="5" y="65" width="28" height="17" fill={PALE} stroke={ORANGE} strokeWidth="1.5" />
              <Person u={5} v={65} line={ORANGE} />
            </g>
          </g>
        </g>
        <g className="sc-pop" style={mv({ d: 3.5 })}>
          <rect x="170" y="54" width="24" height="24" rx="7" fill={ORANGE} />
          <path d="M176 66.5L180.5 71L188.5 61.5" stroke={TOP} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </>
    )
  },

  /* Goods circulate between stock, production, sales and reporting. */
  'erp-systems': () => {
    const units = [
      { x: 160, y: 40, r: 30, h: 32, n: 'erp', d: 0.6 },
      { x: 82, y: 86, r: 25, h: 24, n: 'cube', d: 2.1 },
      { x: 238, y: 86, r: 25, h: 24, n: 'cart', d: 2.1 },
      { x: 160, y: 131, r: 23, h: 16, n: 'chart', d: 0.6 },
    ]
    return (
      <>
        <Floor x={160} y={48} s={124} />
        <path className="sc-flow" d="M82 110L160 71L238 110L160 149Z" stroke={ORANGE} strokeWidth="1.3" strokeDasharray="3 5" />
        <g className="sc-loop"><Box x={82} y={100} r={9} h={9} line={ORANGE} top={PALE} /></g>
        <g className="sc-loop" style={mv({ d: -3 })}><Box x={82} y={100} r={9} h={9} line={ORANGE} top={PALE} /></g>
        {units.map((u, i) => (
          <g key={u.n} className="sc-tile" style={mv({ d: u.d, t: 3 })}>
            <Box x={u.x} y={u.y} r={u.r} h={u.h} top={i ? TOP : PALE} edge={i ? INK : ORANGE} />
            <TopIcon n={u.n} x={u.x} y={u.y} s={i ? 17 : 21} line={i ? INK : ORANGE} />
          </g>
        ))}
      </>
    )
  },

  /* The page builds itself, then someone uses it. */
  'websites-frontend': () => (
    <>
      <Guides />
      <g className="sc-fan" style={mv({ x: 14, y: -7 })}><Panel x={178} y={16} w={84} h={66} fill={SOFT} line={GUIDE} /></g>
      <g className="sc-fan" style={mv({ x: 7, y: -3.5 })}><Panel x={144} y={30} w={90} h={70} fill={SIDE} line={MUTED} /></g>
      <Panel x={94} y={42} w={106} h={78}>
        <path d="M0 12H106" stroke={MUTED} strokeWidth="1" />
        <rect x="8" y="3.5" width="44" height="5.5" rx="2.75" stroke={MUTED} strokeWidth="1" />
        <path className="sc-draw" pathLength={1} d="M9 22H50" stroke={INK} strokeWidth="3" />
        <path className="sc-draw" style={mv({ d: 0.25 })} pathLength={1} d="M9 29H40" stroke={MUTED} strokeWidth="2" />
        <g className="sc-pop" style={mv({ d: 0.6 })}><rect x="9" y="35" width="26" height="9" rx="4.5" fill={ORANGE} /></g>
        <g className="sc-pop" style={mv({ d: 0.8 })}>
          <rect x="60" y="18" width="38" height="28" fill={PALE} stroke={ORANGE} strokeWidth="1.1" />
          <path d="M64 42L74 29L81 37L86 32L94 42Z" fill={ORANGE} />
        </g>
        {[9, 40, 71].map((x, i) => (
          <g key={x} className="sc-pop" style={mv({ d: 1.1 + i * 0.2 })}><rect x={x} y="52" width="27" height="19" fill={SIDE} stroke={MUTED} strokeWidth="1" /></g>
        ))}
        <rect className="sc-ring" style={mv({ d: 2.95 })} x="9" y="35" width="26" height="9" rx="4.5" stroke={ORANGE} strokeWidth="1.5" />
        <g className="sc-cursor"><path d={CURSOR} transform="translate(25 39)" fill="#171717" stroke={TOP} strokeWidth="1.2" strokeLinejoin="round" /></g>
      </Panel>
    </>
  ),

  /* Requests go in, the stack answers. */
  'backend-apis': () => (
    <>
      <path d="M48 36L272 148" stroke={GUIDE} strokeWidth=".9" strokeDasharray="2 4" />
      <path className="sc-flow" d="M22 152L104 111M216 111L298 70" stroke={ORANGE} strokeWidth="1.3" strokeDasharray="3 5" />
      <g className="sc-go" style={mv({ d: 0, t: 3, x: 82, y: -41 })}><Box x={22} y={146} r={9} h={8} line={ORANGE} top={PALE} /></g>
      <g className="sc-go" style={mv({ d: 1.5, t: 3, x: 82, y: -41 })}><Box x={216} y={105} r={9} h={8} line={ORANGE} top={ORANGE} /></g>
      {[118, 88, 58].map((y, i) => (
        <g key={y} className="sc-stack" style={mv({ y: [0, -4, -8][i], t: 3 })}>
          <Box x={160} y={y} r={68} h={14} top={i === 2 ? TOP : SOFT} />
          <g transform={`matrix(1 .5 0 1 92 ${y})`}>
            {[8, 22, 36].map((x, k) => <rect key={x} className="sc-blink" style={mv({ d: (i * 2 + k) * 0.23, t: 1.6 })} x={x} y="5.5" width="10" height="3.5" rx="1" fill={ORANGE} />)}
          </g>
          {i === 2 && <TopIcon n="frontend" x={160} y={58} s={34} line={ORANGE} />}
        </g>
      ))}
    </>
  ),

  /* Releases go out from the cloud; a new server appears when it is needed. */
  'devops-cloud': () => (
    <>
      <Floor x={160} y={62} s={112}><path d="M37 0V112M75 0V112M0 37H112M0 75H112" stroke={GUIDE} strokeWidth=".85" /></Floor>
      <path className="sc-flow" d="M160 56L92 92M160 56L228 92M160 56V126" stroke={ORANGE} strokeWidth="1.3" strokeDasharray="3 5" />
      {[[-68, 36, 0], [68, 36, 0.35], [0, 66, 1.9]].map(([x, y, d]) => (
        <g key={x} className="sc-go" style={mv({ x, y, d, t: x ? 3 : 6 })}><Box x={160} y={50} r={8} h={8} line={ORANGE} top={ORANGE} /></g>
      ))}
      {[92, 228].map((x, i) => (
        <g key={x} className="sc-tile" style={mv({ d: i * 0.35, t: 3 })}>
          <Box x={x} y={92} r={25} h={28} />
          <g transform={`matrix(1 .5 0 1 ${x - 25} 92)`}>
            {[7, 14, 21].map((y, k) => <rect key={y} className="sc-blink" style={mv({ d: k * 0.3 + i * 0.4, t: 1.6 })} x="5" y={y - 1} width="14" height="3" rx="1" fill={ORANGE} />)}
          </g>
        </g>
      ))}
      <Rise id="ca-devops" x={160} y={124} r={24} h={24} d={0.9} top={PALE} edge={ORANGE} />
      <g className="sc-bob soft">
        <Icon n="cloud" x={160} y={34} s={84} w={1.4} fill={TOP} />
        <path className="sc-up" d="M160 54V36M152.5 43L160 35.5L167.5 43" stroke={ORANGE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),

  /* Screens swipe by; a message slides in. */
  'mobile-apps': () => (
    <>
      <Guides />
      <g className="sc-fan" style={mv({ x: 10, y: -5 })}>
        <Panel x={186} y={30} w={52} h={98} rx={7} fill={SIDE} line={MUTED}><path d="M19 6H33M8 20H44M8 28H34M8 36H40" stroke={MUTED} strokeWidth="1.6" strokeLinecap="round" /></Panel>
      </g>
      <Panel x={122} y={22} w={60} h={112} rx={8}>
        <clipPath id="ca-mobile"><rect x="4" y="12" width="52" height="84" /></clipPath>
        <path d="M23 6.5H37" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <g clipPath="url(#ca-mobile)">
          <g className="sc-swipe">
            {['chart', 'cart', 'vision', 'chart'].map((n, i) => (
              <g key={i} transform={`translate(${4 + i * 52} 12)`}>
                <rect x="5" y="4" width="42" height="42" rx="4" fill={i % 3 ? SIDE : PALE} stroke={i % 3 ? INK : ORANGE} strokeWidth="1.2" />
                <Icon n={n} x={26} y={25} s={25} line={i % 3 ? INK : ORANGE} w={1.6} />
                <path d="M5 56H42M5 64H32" stroke={MUTED} strokeWidth="2.2" strokeLinecap="round" />
                <rect x="5" y="71" width="24" height="9" rx="4.5" fill={ORANGE} />
              </g>
            ))}
          </g>
        </g>
        <path d="M22 104H38" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </Panel>
      <g className="sc-note">
        <Panel x={76} y={66} w={66} h={24} rx={5} line={ORANGE}>
          <Icon n="chat" x={14} y={12.5} s={15} line={ORANGE} w={1.7} />
          <path d="M27 9H56M27 15.5H46" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
        </Panel>
      </g>
    </>
  ),

  /* A designer places a block and draws a curve. */
  'ui-ux-graphic-design': () => (
    <>
      <Guides />
      <g className="sc-fan" style={mv({ x: 10, y: -5 })}>
        <Panel x={180} y={20} w={72} h={70} fill={SOFT} line={MUTED}>
          <Icon n="design" x={22} y={24} s={27} />
          <path d="M42 17H62M42 25H56" stroke={MUTED} strokeWidth="1.8" />
          {[ORANGE, '#171717', '#E3DAD0'].map((c, i) => <rect key={c} x={9 + i * 19} y="47" width="14" height="14" rx="2" fill={c} />)}
          <rect className="sc-pick" x="6.5" y="44.5" width="19" height="19" rx="4" stroke={INK} strokeWidth="1.3" />
        </Panel>
      </g>
      <Panel x={88} y={42} w={98} h={82}>
        <path d="M0 27.3H98M0 54.6H98M32.7 0V82M65.3 0V82" stroke={GUIDE} strokeWidth=".8" />
        <rect x="54" y="42" width="34" height="28" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
        <path className="sc-draw" style={mv({ d: 2.4 })} pathLength={1} d="M10 70C22 38 34 82 48 50" stroke={INK} strokeWidth="1.8" />
        <g className="sc-pop" style={mv({ d: 2.3 })}><rect x="7" y="67" width="6" height="6" fill={TOP} stroke={ORANGE} strokeWidth="1.3" /></g>
        <g className="sc-pop" style={mv({ d: 3.3 })}><rect x="45" y="47" width="6" height="6" fill={TOP} stroke={ORANGE} strokeWidth="1.3" /></g>
        <g className="sc-drag">
          <rect className="sc-tint" x="54" y="42" width="34" height="28" fill={PALE} stroke={ORANGE} strokeWidth="1.5" />
          <path d="M51.5 39.5H56.5V44.5H51.5ZM85.5 39.5H90.5V44.5H85.5ZM51.5 67.5H56.5V72.5H51.5ZM85.5 67.5H90.5V72.5H85.5Z" fill={TOP} stroke={ORANGE} strokeWidth="1.2" />
          <path d={CURSOR} transform="translate(77 59)" fill="#171717" stroke={TOP} strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      </Panel>
    </>
  ),
}

/** Fallback for services added later in the CMS. */
const Default = () => (
  <>
    <Guides />
    <Floor x={160} y={78} s={76} fill={SIDE} />
    <path className="sc-flow" d="M112 72V110M208 72V110" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 5" />
    <g className="sc-bob">
      <Box x={160} y={62} r={68} h={8} />
      <TopIcon n="cube" x={160} y={62} s={36} line={ORANGE} />
    </g>
  </>
)

/** Animated isometric scene for each service card. */
export function CapabilityArt({ slug }: { slug: string }) {
  return <LiveArt className="cx-art" viewBox="0 0 320 184">{(ART[slug] || Default)()}</LiveArt>
}
