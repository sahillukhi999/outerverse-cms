import type { BlockOf } from './types'

export function Bands({ block }: { block: BlockOf<'bands'> }) {
  const a = (block.orangeBand || []).map((t) => t.text)
  const b = (block.greyBand || []).map((t) => t.text)
  const twice = (list: string[]) => [...list, ...list, ...list]
  return (
    <div className="band" aria-hidden="true">
      <div className="band-in">
        <div className="band-move" data-band="a">
          <div className="band-track">{twice(a).map((t, i) => <span key={i}>{t}</span>)}</div>
        </div>
      </div>
      {!!b.length && (
        <div className="band-in alt">
          <div className="band-move" data-band="b">
            <div className="band-track">{twice(b).map((t, i) => <span key={i}>{t}</span>)}</div>
          </div>
        </div>
      )}
    </div>
  )
}
