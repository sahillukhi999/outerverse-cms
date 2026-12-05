import React from 'react'

/** Round flags and line-art landmarks, drawn inline so there are no image files to host. */
export const flags: Record<string, React.ReactNode> = {
  in: (
    <>
      <rect width="60" height="20" fill="#FF9933" />
      <rect y="20" width="60" height="20" fill="#fff" />
      <rect y="40" width="60" height="20" fill="#138808" />
      <circle cx="30" cy="30" r="7" fill="none" stroke="#000080" strokeWidth="1.6" />
      <circle cx="30" cy="30" r="1.4" fill="#000080" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1="30" y1="30" x2={30 + 7 * Math.cos((i * Math.PI) / 6)} y2={30 + 7 * Math.sin((i * Math.PI) / 6)} stroke="#000080" strokeWidth=".7" />
      ))}
    </>
  ),
  gb: (
    <>
      <rect width="60" height="60" fill="#012169" />
      <path d="M0 0 60 60M60 0 0 60" stroke="#fff" strokeWidth="10" />
      <path d="M0 0 60 60M60 0 0 60" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v60M0 30h60" stroke="#fff" strokeWidth="16" />
      <path d="M30 0v60M0 30h60" stroke="#C8102E" strokeWidth="9" />
    </>
  ),
  jo: (
    <>
      <rect width="60" height="20" fill="#000" />
      <rect y="20" width="60" height="20" fill="#fff" />
      <rect y="40" width="60" height="20" fill="#007A3D" />
      <path d="M0 0 36 30 0 60z" fill="#CE1126" />
      <path d="m11 30 1.4 3.2 3.4.3-2.6 2.2.8 3.3-3-1.8-3 1.8.8-3.3-2.6-2.2 3.4-.3z" fill="#fff" transform="translate(1 -4)" />
    </>
  ),
  ae: (
    <>
      <rect width="60" height="20" fill="#00732F" />
      <rect y="20" width="60" height="20" fill="#fff" />
      <rect y="40" width="60" height="20" fill="#000" />
      <rect width="17" height="60" fill="#FF0000" />
    </>
  ),
}

const L = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const landmarks: Record<string, React.ReactNode> = {
  /** London Eye */
  eye: (
    <g {...L}>
      <circle cx="100" cy="70" r="52" />
      <circle cx="100" cy="70" r="6" />
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i * Math.PI) / 8
        return <line key={i} x1="100" y1="70" x2={100 + 52 * Math.cos(a)} y2={70 + 52 * Math.sin(a)} strokeWidth="1" />
      })}
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i * Math.PI) / 8
        return <circle key={`c${i}`} cx={100 + 52 * Math.cos(a)} cy={70 + 52 * Math.sin(a)} r="3.4" fill="currentColor" stroke="none" />
      })}
      <path d="M100 70 74 150M100 70 126 150M70 150h60" />
      <path d="M10 152c20-6 30 6 50 0s30-6 50 0 30 6 50 0 20-4 30 0" strokeWidth="1.8" />
    </g>
  ),
  /** Burj Khalifa */
  burj: (
    <g {...L}>
      <path d="M100 6v34M96 40h8" />
      <path d="M94 40 92 62h16l-2-22M92 62 88 88h24l-4-26M88 88l-5 30h34l-5-30M83 118l-8 34h50l-8-34" />
      <path d="M60 152h80M20 152h20M160 152h20" />
      <path d="M100 40v112" strokeWidth="1" />
    </g>
  ),
  /** Petra, Al-Khazneh (the Treasury) */
  petra: (
    <g {...L}>
      <path d="M22 152V50c0-8 6-12 12-12h132c6 0 12 4 12 12v102" strokeWidth="1.8" />
      <path d="M60 152V70h80v82M52 70h96M66 70l34-22 34 22" />
      <path d="M72 70v82M88 70v82M112 70v82M128 70v82" strokeWidth="1.6" />
      <circle cx="100" cy="92" r="13" />
      <path d="M88 152v-32a12 12 0 0 1 24 0v32" />
      <path d="M40 152h120" />
    </g>
  ),
  /** Surat Diamond Bourse: interlinked office towers around a central spine */
  bourse: (
    <g {...L}>
      <path d="M20 152V92h30v60M50 152V70h34v82M84 152V40h32v112M116 152V70h34v82M150 152V92h30v60" />
      <path d="M84 40l16-18 16 18" />
      <path d="M92 60h16M92 80h16M92 100h16M92 120h16M58 90h18M58 110h18M58 130h18M124 90h18M124 110h18M124 130h18M26 112h18M26 132h18M156 112h18M156 132h18" strokeWidth="1.4" />
      <path d="M10 152h180" />
    </g>
  ),
}
