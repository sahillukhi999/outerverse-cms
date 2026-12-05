import React from 'react'

/** Circle as a path, so every icon is a single stroke-only SVG that inherits the card's text colour. */
const c = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

export const SERVICE_ICONS: Record<string, { label: string; d: string }> = {
  ai: { label: 'AI / sparkle', d: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8z' },
  ml: { label: 'Neural network', d: `${c(5, 6, 2)} ${c(5, 18, 2)} ${c(12, 12, 2)} ${c(19, 6, 2)} ${c(19, 18, 2)} M6.7 7l3.6 3.9 M6.7 17l3.6-3.9 M13.7 10.9L17.3 7 M13.7 13.1l3.6 3.9` },
  vision: { label: 'Eye / vision', d: `M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z ${c(12, 12, 3)}` },
  agents: { label: 'AI agent / robot', d: `M5 8h14a2 2 0 012 2v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-7a2 2 0 012-2z M12 8V4 ${c(12, 3.4, 0.6)} ${c(8.5, 13, 1)} ${c(15.5, 13, 1)} M9 16.5h6` },
  agenticOs: { label: 'Agentic OS / terminal', d: 'M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z M3 9h18 M7 13l2.5 2L7 17 M12 17h5' },
  crm: { label: 'CRM / people', d: `${c(9, 8, 3)} M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6 ${c(17, 9, 2.5)} M17 14c2.8 0 5 2.2 5 5` },
  erp: { label: 'ERP / linked boxes', d: 'M4 3h6v6H4z M14 3h6v6h-6z M9 15h6v6H9z M10 6h4 M7 9v3h10V9 M12 12v3' },
  web: { label: 'Website / globe', d: `${c(12, 12, 9)} M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18` },
  frontend: { label: 'Frontend / code', d: 'M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16' },
  backend: { label: 'Backend / server', d: `M4 4h16a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1z M4 14h16a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4a1 1 0 011-1z ${c(7, 7, 0.6)} ${c(7, 17, 0.6)} M11 7h6 M11 17h6` },
  devops: { label: 'DevOps / loop', d: 'M12 12c2-3 3.5-4 5.5-4a4 4 0 010 8c-2 0-3.5-1-5.5-4z M12 12c-2 3-3.5 4-5.5 4a4 4 0 010-8c2 0 3.5 1 5.5 4z' },
  mobile: { label: 'Mobile / phone', d: 'M9.5 2h5A2.5 2.5 0 0117 4.5v15a2.5 2.5 0 01-2.5 2.5h-5A2.5 2.5 0 017 19.5v-15A2.5 2.5 0 019.5 2z M11 18.5h2' },
  design: { label: 'Design / pen', d: `M12 3l5 8-5 10-5-10z ${c(12, 11, 1.5)} M12 12.5V21` },
  database: { label: 'Database', d: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6' },
  shield: { label: 'Security / shield', d: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4' },
  chart: { label: 'Analytics / chart', d: 'M4 20V4 M4 20h16 M8 16v-4 M12 16V8 M16 16v-6' },
  chat: { label: 'Chat', d: 'M4 5h16v11H9l-5 4z' },
  mail: { label: 'Email', d: 'M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z M3 7l9 6 9-6' },
  cloud: { label: 'Cloud', d: 'M7 18a4 4 0 010-8 5.5 5.5 0 0110.5 1.5A3.3 3.3 0 0117 18z' },
  cart: { label: 'E-commerce / cart', d: `M3 4h3l2.5 11h9L20 7H7 ${c(10, 20, 0.6)} ${c(17, 20, 0.6)}` },
  cube: { label: 'Product / cube', d: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9' },
}

export const iconOptions = Object.entries(SERVICE_ICONS).map(([value, { label }]) => ({ label, value }))

export function ServiceIcon({ name, size = 44 }: { name?: string | null; size?: number }) {
  const icon = SERVICE_ICONS[name || ''] || SERVICE_ICONS.ai
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icon.d} />
    </svg>
  )
}
