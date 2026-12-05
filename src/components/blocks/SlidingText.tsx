import type { BlockOf } from './types'

export function SlidingText({ block }: { block: BlockOf<'slidingText'> }) {
  return (
    <div className="slide-text" aria-hidden="true">
      <div data-slide>{block.text} · {block.text}</div>
    </div>
  )
}
