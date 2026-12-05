'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { SmartLink } from './ui'

type Props = { siteName: string; logoUrl?: string; nav: { label: string; url: string }[]; button?: { label?: string | null; url?: string | null } }

export function Header({ siteName, logoUrl, nav, button }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  // Section links like #team only exist on the homepage, so point them there from other pages.
  const fix = (u?: string | null) => (u && u.startsWith('#') && pathname !== '/' ? `/${u}` : u || '#')

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 10)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setOpen(false), [pathname])

  return (
    <header id="hdr" className={`${scrolled ? 'scrolled' : ''}${open ? ' open' : ''}`}>
      <div className="wrap nav">
        <SmartLink href="/" className="logo" aria-label={`${siteName} home`}>
          {logoUrl && <img src={logoUrl} alt="" />}
          {siteName}
        </SmartLink>
        <ul>
          {nav.map((n, i) => (
            <li key={i}><SmartLink href={fix(n.url)} onClick={() => setOpen(false)}>{n.label}</SmartLink></li>
          ))}
        </ul>
        {button?.label && <SmartLink href={fix(button.url)} className="btn btn-o">{button.label}</SmartLink>}
        <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /></button>
      </div>
    </header>
  )
}
