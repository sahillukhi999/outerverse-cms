import { ServicesExplorer } from './ServicesExplorer'
import type { BlockOf } from './types'

/** The /services body: an interactive capability explorer (one active area at a time) plus the "part of every project" band. */
export async function ServiceAreas({ block }: { block: BlockOf<'serviceAreas'> }) {
  const groups = block.groups || []

  const data = groups.map((g) => ({
    title: g.title,
    areas: (g.areas || []).map((a) => ({
      name: a.name,
      line: a.line || '',
      build: (a.build || []).map((b) => b.text),
      tools: (a.tools || []).map((t) => t.text),
      proof: (a.proof || []).map((p) => ({ label: p.label, url: p.url || '' })),
    })),
  }))

  return (
    <>
      <section className="cx" id="capabilities">
        <div className="wrap">
          <div className="cx-head" data-reveal>
            <h2>Pick a capability.<br />See what we build.</h2>
          </div>
          <ServicesExplorer groups={data} />
        </div>
      </section>

      </>
  )
}
