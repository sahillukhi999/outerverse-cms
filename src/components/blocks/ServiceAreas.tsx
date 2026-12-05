import { getPayloadClient } from '@/lib/payload'
import { ArrowUpRight, SmartLink } from '../ui'
import { ServicesExplorer, type ExplorerProject } from './ServicesExplorer'
import type { BlockOf } from './types'

/** The /services body: an interactive capability explorer (one active area at a time) plus the "part of every project" band. */
export async function ServiceAreas({ block }: { block: BlockOf<'serviceAreas'> }) {
  const groups = block.groups || []
  const slugs = new Set<string>()
  for (const g of groups) for (const a of g.areas || []) for (const p of a.proof || []) {
    const m = /^\/projects\/([^/?#]+)/.exec(p.url || '')
    if (m) slugs.add(m[1])
  }

  const projects: Record<string, ExplorerProject> = {}
  if (slugs.size) {
    const payload = await getPayloadClient()
    const res = await payload.find({ collection: 'projects', where: { slug: { in: [...slugs] } }, limit: 100, depth: 1 })
    for (const p of res.docs) {
      projects[p.slug] = {
        title: p.title,
        summary: p.summary || '',
        practice: p.practice || '',
      }
    }
  }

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
            <span className="cx-no">01 — Capabilities</span>
            <h2>Pick a capability.<br />See what we build.</h2>
          </div>
          <ServicesExplorer groups={data} projects={projects} />
        </div>
      </section>

      {!!block.everyProject?.length && (
        <section className="ev">
          <div className="wrap">
            <h2 className="ev-h" data-reveal>{block.everyProjectHeading || 'Part of every project'}</h2>
            <div className="ev-grid">
              {block.everyProject.map((e, i) => (
                <div key={i} className="ev-card" data-reveal style={{ ['--d' as string]: `${i * 0.1}s` }}>
                  <span className="ev-n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{e.title}</h3>
                  {e.text && <p>{e.text}</p>}
                  {e.link?.label && <SmartLink href={e.link.url}>{e.link.label}<ArrowUpRight size={11} /></SmartLink>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
