import { Lines, Pill } from '../ui'
import type { BlockOf } from './types'

export function FAQ({ block }: { block: BlockOf<'faq'> }) {
  const items = block.items || []
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((q) => ({ '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.answer } })),
  }
  return (
    <section className="faq" id="faq">
      <div className="wrap faq-wrap">
        <div className="faq-head" data-reveal>
          <Pill text={block.pill} />
          <h2 className="h2" style={{ marginTop: 16 }}><Lines text={block.heading} /></h2>
        </div>
        <div className="faq-list">
          {items.map((q, i) => (
            <details key={i} data-reveal>
              <summary>{q.question}<span aria-hidden="true" /></summary>
              <p>{q.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    </section>
  )
}
