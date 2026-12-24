'use client'
import { useCallback, useState } from 'react'
import { ArrowUpRight, RiseLines, SmartLink, SwapLine } from '../ui'
import { HeroGraphic } from './HeroGraphic'

type Props = {
  lead: string
  ending: string
  text?: string | null
  button: { label?: string | null; url?: string | null }
  nodes: string[]
  centre: string
}

/** The graphic drives the headline: point at a node and "We build" finishes with it. */
export function ServicesHeroView({ lead, ending, text, button, nodes, centre }: Props) {
  const [active, setActive] = useState<number | null>(null)
  const [touched, setTouched] = useState(false)
  const onActive = useCallback((i: number | null) => {
    setActive(i)
    if (i !== null) setTouched(true)
  }, [])
  const node = active === null ? null : nodes[active]

  return (
    <div className="wrap sh-grid">
      <div className="sh-copy">
        <h1 className="sh-h1">
          <RiseLines text={lead} />{' '}
          <SwapLine text={node ? `${node}.` : ending} on={!!node} swapped={touched} />
        </h1>
        <div className="sh-foot">
          {text && <p className="sh-text">{text}</p>}
          {button.label && <SmartLink href={button.url} className="btn btn-o">{button.label} <ArrowUpRight /></SmartLink>}
        </div>
      </div>
      <HeroGraphic nodes={nodes} centre={centre} on={active} onActive={onActive} />
    </div>
  )
}
