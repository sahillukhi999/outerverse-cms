import { RichText } from '@payloadcms/richtext-lexical/react'
import type { BlockOf } from './types'

export function RichTextBlock({ block }: { block: BlockOf<'richText'> }) {
  return (
    <section className="rt-section">
      <div className={`wrap rt ${block.width === 'wide' ? 'rt-wide' : 'rt-narrow'}`} data-reveal>
        <RichText data={block.content} />
      </div>
    </section>
  )
}
