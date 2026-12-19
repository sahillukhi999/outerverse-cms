const S_GUIDE = 'rgba(23,23,23,.13)'
const S_MUTED = 'rgba(23,23,23,.26)'
const S_INK = 'rgba(23,23,23,.54)'
const F_TOP = '#FFFFFF'
const F_SIDE = '#F3EEE8'
const F_SOFT = '#FAF8F5'
const F_ACCENT = 'rgba(242,96,4,.08)'
const ORANGE = '#F26004'

export function CapabilityArt({ slug }: { slug: string }) {
  const renderArt = () => {
    switch (slug) {
      case 'ai-generative-ai':
        return (
          <>
            <line x1="36" y1="150" x2="284" y2="26" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="56" y1="42" x2="268" y2="148" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <g>
              <polygon points="160,82 246,125 160,168 74,125" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <line x1="126" y1="126" x2="178" y2="100" stroke={S_MUTED} strokeWidth="1.2" strokeLinecap="round" />
              <line x1="138" y1="132" x2="196" y2="103" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
              <line x1="150" y1="138" x2="192" y2="117" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
            </g>
            <line x1="88" y1="68" x2="88" y2="118" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 3" />
            <line x1="232" y1="68" x2="232" y2="118" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 3" />
            <g className="iso-lift">
              <polygon points="160,24 238,63 160,102 82,63" fill={F_TOP} stroke={S_INK} strokeWidth="1.25" />
              <polygon points="160,24 238,63 160,102 82,63" fill="none" stroke={S_GUIDE} strokeWidth="0.8" transform="translate(0 -5)" />
              <polygon points="160,46 168,59 184,63 168,67 160,80 152,67 136,63 152,59" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.3" strokeLinejoin="round" />
              <circle cx="160" cy="63" r="2.2" fill={ORANGE} />
              <rect x="157.5" y="21.5" width="5" height="5" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
              <rect x="235.5" y="60.5" width="5" height="5" fill={F_TOP} stroke={ORANGE} strokeWidth="1" />
              <rect x="157.5" y="99.5" width="5" height="5" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
              <rect x="79.5" y="60.5" width="5" height="5" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
            </g>
          </>
        )

      case 'machine-learning':
        return (
          <>
            <line x1="42" y1="156" x2="282" y2="36" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="48" y1="68" x2="274" y2="181" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="160,64 256,112 160,160 64,112" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
            <line x1="112" y1="88" x2="208" y2="136" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="136" y1="76" x2="232" y2="124" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="88" y1="100" x2="184" y2="148" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="112" y1="136" x2="208" y2="88" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="136" y1="148" x2="232" y2="100" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="88" y1="124" x2="184" y2="76" stroke={S_GUIDE} strokeWidth="0.85" />
            <g className="iso-lift">
              <polygon points="116,102 132,94 148,102 132,110" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="116,102 132,110 132,126 116,118" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="132,110 148,102 148,118 132,126" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="144,74 160,66 176,74 160,82" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
              <polygon points="144,74 160,82 160,114 144,106" fill={F_SIDE} stroke={S_INK} strokeWidth="1.05" />
              <polygon points="160,82 176,74 176,106 160,114" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
              <polygon points="172,42 188,34 204,42 188,50" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.25" />
              <polygon points="172,42 188,50 188,102 172,94" fill={F_SIDE} stroke={S_INK} strokeWidth="1.1" />
              <polygon points="188,50 204,42 204,94 188,102" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
              <polyline points="96,112 132,96 160,68 188,36 226,22" fill="none" stroke={ORANGE} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="132" cy="96" r="2.6" fill={F_TOP} stroke={ORANGE} strokeWidth="1.2" />
              <circle cx="160" cy="68" r="2.6" fill={F_TOP} stroke={ORANGE} strokeWidth="1.2" />
              <circle cx="188" cy="36" r="3" fill={ORANGE} />
            </g>
          </>
        )

      case 'deep-learning-computer-vision':
        return (
          <>
            <line x1="50" y1="154" x2="274" y2="42" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="60" y1="36" x2="262" y2="137" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="168,30 236,64 236,134 168,100" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <line x1="185" y1="38.5" x2="185" y2="108.5" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="202" y1="47" x2="202" y2="117" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="219" y1="55.5" x2="219" y2="125.5" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="168" y1="54" x2="236" y2="88" stroke={S_GUIDE} strokeWidth="0.85" />
            <line x1="168" y1="77" x2="236" y2="111" stroke={S_GUIDE} strokeWidth="0.85" />
            <g className="iso-lift">
              <polygon points="128,50 196,84 196,154 128,120" fill={F_TOP} fillOpacity="0.9" stroke={S_INK} strokeWidth="1.15" />
              <polygon points="145,74 162,82.5 162,102.5 145,94" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.2" />
              <polygon points="162,82.5 179,91 179,111 162,102.5" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.9" />
              <polygon points="145,94 162,102.5 162,122.5 145,114" fill={F_SOFT} stroke={S_MUTED} strokeWidth="0.9" />
              <polygon points="88,70 156,104 156,174 88,140" fill={F_TOP} fillOpacity="0.72" stroke={S_MUTED} strokeWidth="1" />
              <polyline points="103,103 103,95 111,99" fill="none" stroke={ORANGE} strokeWidth="1.5" />
              <polyline points="133,110 141,114 141,122" fill="none" stroke={ORANGE} strokeWidth="1.5" />
              <polyline points="103,127 103,135 111,139" fill="none" stroke={ORANGE} strokeWidth="1.5" />
              <polyline points="133,150 141,154 141,146" fill="none" stroke={ORANGE} strokeWidth="1.5" />
              <line x1="103" y1="95" x2="145" y2="74" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 3" />
              <line x1="141" y1="154" x2="179" y2="135" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 3" />
            </g>
          </>
        )

      case 'ai-agents':
        return (
          <>
            <ellipse cx="160" cy="96" rx="110" ry="52" fill="none" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="3 4" />
            <ellipse cx="160" cy="96" rx="68" ry="32" fill="none" stroke={S_MUTED} strokeWidth="0.95" />
            <line x1="160" y1="88" x2="86" y2="112" stroke={S_MUTED} strokeWidth="1" />
            <line x1="160" y1="88" x2="236" y2="74" stroke={ORANGE} strokeWidth="1.15" />
            <line x1="160" y1="88" x2="220" y2="134" stroke={S_MUTED} strokeWidth="1" />
            <line x1="160" y1="88" x2="108" y2="56" stroke={S_MUTED} strokeWidth="1" />
            <g>
              <polygon points="86,98 110,110 86,122 62,110" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
              <polygon points="62,110 86,122 86,129 62,117" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="86,122 110,110 110,117 86,129" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            </g>
            <g>
              <polygon points="220,120 244,132 220,144 196,132" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
              <polygon points="196,132 220,144 220,151 196,139" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="220,144 244,132 244,139 220,151" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            </g>
            <g>
              <polygon points="108,43 130,54 108,65 86,54" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
              <polygon points="86,54 108,65 108,71 86,60" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
              <polygon points="108,65 130,54 130,60 108,71" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            </g>
            <g className="iso-lift">
              <polygon points="236,56 262,69 236,82 210,69" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.25" />
              <polygon points="210,69 236,82 236,89 210,76" fill={F_SIDE} stroke={S_INK} strokeWidth="1" />
              <polygon points="236,82 262,69 262,76 236,89" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
            </g>
            <g className="iso-lift">
              <polygon points="160,58 192,74 160,90 128,74" fill={F_TOP} stroke={S_INK} strokeWidth="1.3" />
              <polygon points="128,74 160,90 160,114 128,98" fill={F_SIDE} stroke={S_INK} strokeWidth="1.2" />
              <polygon points="160,90 192,74 192,98 160,114" fill={F_TOP} stroke={S_INK} strokeWidth="1.2" />
              <circle cx="160" cy="74" r="3.4" fill={ORANGE} />
            </g>
          </>
        )

      case 'agentic-os':
        return (
          <>
            <line x1="48" y1="158" x2="280" y2="42" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="196,26 266,61 266,125 196,90" fill={F_SOFT} stroke={S_GUIDE} strokeWidth="1" />
            <polygon points="174,37 244,72 244,136 174,101" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="152,48 222,83 222,147 152,112" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
            <g className="iso-lift">
              <polygon points="130,59 200,94 200,158 130,123" fill={F_TOP} stroke={S_INK} strokeWidth="1.2" />
              <line x1="130" y1="73" x2="200" y2="108" stroke={S_MUTED} strokeWidth="0.9" />
              <circle cx="139" cy="70" r="1.8" fill={ORANGE} />
              <circle cx="145" cy="73" r="1.8" fill={S_MUTED} />
              <circle cx="151" cy="76" r="1.8" fill={S_MUTED} />
              <polygon points="142,88 188,111 188,125 142,102" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.1" />
              <line x1="142" y1="112" x2="178" y2="130" stroke={S_MUTED} strokeWidth="1.1" strokeLinecap="round" />
              <line x1="142" y1="120" x2="170" y2="134" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
            </g>
            <polygon points="74,90 124,115 124,160 74,135" fill={F_SIDE} fillOpacity="0.92" stroke={S_MUTED} strokeWidth="1" />
            <circle cx="99" cy="126" r="7" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
            <circle cx="99" cy="126" r="2.2" fill={ORANGE} />
            <line x1="124" y1="134" x2="130" y2="131" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="2 2" />
          </>
        )

      case 'crm-systems':
        return (
          <>
            <line x1="42" y1="148" x2="278" y2="30" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="160,34 268,88 160,142 52,88" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1.05" />
            <polygon points="52,88 160,142 160,152 52,98" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="160,142 268,88 268,98 160,152" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            <line x1="124" y1="52" x2="232" y2="106" stroke={S_GUIDE} strokeWidth="1" />
            <line x1="88" y1="70" x2="196" y2="124" stroke={S_GUIDE} strokeWidth="1" />
            <polygon points="116,74 140,86 124,94 100,82" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="148,90 172,102 156,110 132,98" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="154,58 178,70 162,78 138,66" fill={F_TOP} stroke={S_INK} strokeWidth="1" />
            <g className="iso-lift">
              <polygon points="196,64 226,79 208,88 178,73" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.25" />
              <circle cx="202" cy="76" r="2.2" fill={ORANGE} />
              <line x1="184" y1="100" x2="218" y2="83" stroke={ORANGE} strokeWidth="1" strokeDasharray="2 3" />
            </g>
          </>
        )

      case 'erp-systems':
        return (
          <>
            <line x1="40" y1="154" x2="280" y2="34" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="160,64 252,110 160,156 68,110" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="122,74 150,88 122,102 94,88" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="94,88 122,102 122,126 94,112" fill={F_SIDE} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="122,102 150,88 150,112 122,126" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="198,74 226,88 198,102 170,88" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="170,88 198,102 198,126 170,112" fill={F_SIDE} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="198,102 226,88 226,112 198,126" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <g className="iso-lift">
              <polygon points="160,30 192,46 160,62 128,46" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.3" />
              <polygon points="128,46 160,62 160,92 128,76" fill={F_SIDE} stroke={S_INK} strokeWidth="1.15" />
              <polygon points="160,62 192,46 192,76 160,92" fill={F_TOP} stroke={S_INK} strokeWidth="1.15" />
              <line x1="128" y1="68" x2="108" y2="78" stroke={ORANGE} strokeWidth="1" strokeDasharray="2 3" />
              <line x1="192" y1="68" x2="212" y2="78" stroke={ORANGE} strokeWidth="1" strokeDasharray="2 3" />
            </g>
            <polygon points="160,104 188,118 160,132 132,118" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
            <polygon points="132,118 160,132 160,146 132,132" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="160,132 188,118 188,132 160,146" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
          </>
        )

      case 'backend-apis':
        return (
          <>
            <line x1="40" y1="150" x2="282" y2="29" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="62" y1="38" x2="262" y2="138" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="160,44 246,87 160,130 74,87" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" transform="translate(0 18)" />
            <g className="iso-lift">
              <polygon points="160,40 234,77 160,114 86,77" fill={F_TOP} stroke={S_INK} strokeWidth="1.25" />
              <polygon points="86,77 160,114 160,136 86,99" fill={F_SIDE} stroke={S_INK} strokeWidth="1.15" />
              <polygon points="160,114 234,77 234,99 160,136" fill={F_TOP} stroke={S_INK} strokeWidth="1.15" />
              <polygon points="160,58 202,79 160,100 118,79" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
              <polyline points="150,75 142,79 150,83" fill="none" stroke={ORANGE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="170,75 178,79 170,83" fill="none" stroke={ORANGE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="163" y1="73" x2="157" y2="85" stroke={S_INK} strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="106" cy="98" r="2.2" fill={ORANGE} />
              <circle cx="116" cy="103" r="2.2" fill={S_MUTED} />
              <circle cx="126" cy="108" r="2.2" fill={S_MUTED} />
            </g>
            <line x1="216" y1="54" x2="254" y2="35" stroke={S_MUTED} strokeWidth="1" strokeDasharray="2 3" />
            <circle cx="256" cy="34" r="3" fill={F_TOP} stroke={ORANGE} strokeWidth="1.3" />
          </>
        )

      case 'websites-frontend':
        return (
          <>
            <line x1="42" y1="158" x2="280" y2="39" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="176,26 254,65 254,129 176,90" fill={F_SOFT} stroke={S_GUIDE} strokeWidth="1" />
            <polygon points="146,41 224,80 224,144 146,105" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <g className="iso-lift">
              <polygon points="108,58 196,102 196,162 108,118" fill={F_TOP} stroke={S_INK} strokeWidth="1.25" />
              <line x1="108" y1="72" x2="196" y2="116" stroke={S_MUTED} strokeWidth="0.95" />
              <circle cx="118" cy="69" r="1.9" fill={ORANGE} />
              <circle cx="124" cy="72" r="1.9" fill={S_MUTED} />
              <circle cx="130" cy="75" r="1.9" fill={S_MUTED} />
              <polygon points="120,88 184,120 184,136 120,104" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.05" />
              <polygon points="120,111 149,125.5 149,138 120,123.5" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.9" />
              <polygon points="155,128.5 184,143 184,155.5 155,141" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.9" />
            </g>
          </>
        )

      case 'mobile-apps':
        return (
          <>
            <line x1="48" y1="156" x2="274" y2="43" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="178,44 226,68 226,144 178,120" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1.05" />
            <line x1="196" y1="59" x2="208" y2="65" stroke={S_MUTED} strokeWidth="1.3" strokeLinecap="round" />
            <g className="iso-lift">
              <polygon points="118,46 168,71 168,155 118,130" fill={F_TOP} stroke={S_INK} strokeWidth="1.25" />
              <line x1="137" y1="62" x2="149" y2="68" stroke={S_INK} strokeWidth="1.2" strokeLinecap="round" />
              <polygon points="128,74 158,89 158,113 128,98" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.15" />
              <line x1="128" y1="108" x2="156" y2="122" stroke={S_MUTED} strokeWidth="1.1" strokeLinecap="round" />
              <line x1="128" y1="116" x2="150" y2="127" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
              <polygon points="94,94 128,111 128,129 94,112" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
              <circle cx="104" cy="107" r="2.5" fill={ORANGE} />
              <line x1="110" y1="110" x2="122" y2="116" stroke={S_MUTED} strokeWidth="1.1" strokeLinecap="round" />
            </g>
          </>
        )

      case 'ui-ux-graphic-design':
        return (
          <>
            <line x1="46" y1="154" x2="276" y2="39" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="168,32 238,67 238,131 168,96" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
            <circle cx="192" cy="70" r="10" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <line x1="208" y1="74" x2="228" y2="84" stroke={S_MUTED} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="208" y1="84" x2="224" y2="92" stroke={S_GUIDE} strokeWidth="1.1" strokeLinecap="round" />
            <g className="iso-lift">
              <polygon points="104,56 174,91 174,155 104,120" fill={F_TOP} fillOpacity="0.95" stroke={S_INK} strokeWidth="1.2" />
              <polygon points="116,74 134,83 134,101 116,92" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.15" />
              <polygon points="140,86 158,95 158,113 140,104" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.95" />
              <polygon points="116,98 134,107 134,125 116,116" fill={F_SIDE} stroke={S_MUTED} strokeWidth="0.95" />
              <polygon points="140,110 158,119 158,137 140,128" fill={F_SOFT} stroke={S_MUTED} strokeWidth="0.95" />
              <circle cx="104" cy="56" r="2.5" fill={F_TOP} stroke={ORANGE} strokeWidth="1.2" />
              <circle cx="174" cy="155" r="2.5" fill={F_TOP} stroke={ORANGE} strokeWidth="1.2" />
            </g>
          </>
        )

      case 'devops-cloud':
        return (
          <>
            <line x1="28" y1="146" x2="292" y2="14" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <line x1="36" y1="54" x2="286" y2="179" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="160,52 272,108 160,164 48,108" fill={F_SOFT} stroke={S_MUTED} strokeWidth="1" />
            <line x1="112" y1="98" x2="160" y2="74" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="160" y1="74" x2="208" y2="98" stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="112" y1="98" x2="160" y2="122" stroke={S_MUTED} strokeWidth="1" />
            <line x1="208" y1="98" x2="160" y2="122" stroke={S_MUTED} strokeWidth="1" />
            <polygon points="112,78 136,90 112,102 88,90" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="88,90 112,102 112,120 88,108" fill={F_SIDE} stroke={S_INK} strokeWidth="1.05" />
            <polygon points="112,102 136,90 136,108 112,120" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
            <polygon points="208,78 232,90 208,102 184,90" fill={F_TOP} stroke={S_INK} strokeWidth="1.1" />
            <polygon points="184,90 208,102 208,120 184,108" fill={F_SIDE} stroke={S_INK} strokeWidth="1.05" />
            <polygon points="208,102 232,90 232,108 208,120" fill={F_TOP} stroke={S_INK} strokeWidth="1.05" />
            <g className="iso-lift">
              <polygon points="160,32 190,47 160,62 130,47" fill={F_ACCENT} stroke={ORANGE} strokeWidth="1.3" />
              <polygon points="130,47 160,62 160,86 130,71" fill={F_SIDE} stroke={S_INK} strokeWidth="1.15" />
              <polygon points="160,62 190,47 190,71 160,86" fill={F_TOP} stroke={S_INK} strokeWidth="1.15" />
              <circle cx="160" cy="47" r="2.8" fill={ORANGE} />
            </g>
            <polygon points="160,110 184,122 160,134 136,122" fill={F_TOP} stroke={S_MUTED} strokeWidth="1.05" />
            <polygon points="136,122 160,134 160,148 136,136" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <polygon points="160,134 184,122 184,136 160,148" fill={F_TOP} stroke={S_MUTED} strokeWidth="1" />
          </>
        )

      default:
        return (
          <>
            <line x1="48" y1="152" x2="272" y2="40" stroke={S_GUIDE} strokeWidth="0.9" strokeDasharray="2 4" />
            <polygon points="160,64 236,102 160,140 84,102" fill={F_SIDE} stroke={S_MUTED} strokeWidth="1" />
            <g className="iso-lift">
              <polygon points="160,36 228,70 160,104 92,70" fill={F_TOP} stroke={S_INK} strokeWidth="1.2" />
              <circle cx="160" cy="70" r="3.2" fill={ORANGE} />
            </g>
          </>
        )
    }
  }

  return (
    <div className="cx-art" aria-hidden="true">
      <svg viewBox="0 0 320 184" fill="none" focusable="false">
        {renderArt()}
      </svg>
    </div>
  )
}
