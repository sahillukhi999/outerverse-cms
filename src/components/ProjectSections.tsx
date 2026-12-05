import type { Project } from '@/payload-types'

const List = ({ items }: { items?: { text: string }[] | null }) =>
  items?.length ? <ul>{items.map((x, i) => <li key={i}>{x.text}</li>)}</ul> : null

/** The structured case-study sections of a project (everything except the free-form write-up). */
export function ProjectSections({ p }: { p: Project }) {
  const hasAny = p.longDescription || p.impact || p.atAGlance?.length || p.challenge || p.whatWeBuilt?.length || p.howItWorks || p.hardProblems?.length || p.results?.length || p.features?.length || p.integrations?.length || p.tech?.length
  if (!hasAny) return null
  return (
    <section className="proj-sections">
      <div className="wrap">
        {p.longDescription && <div data-reveal><h2>Overview</h2><p>{p.longDescription}</p></div>}
        {!!p.atAGlance?.length && <div data-reveal><h2>At a glance</h2><List items={p.atAGlance} /></div>}
        {p.challenge && <div data-reveal><h2>The challenge</h2><p>{p.challenge}</p></div>}
        {!!p.whatWeBuilt?.length && <div data-reveal><h2>What we built</h2><List items={p.whatWeBuilt} /></div>}
        {!!p.features?.length && <div data-reveal><h2>Key features</h2><List items={p.features} /></div>}
        {p.howItWorks && <div data-reveal><h2>How it works</h2><p>{p.howItWorks}</p></div>}
        {!!p.hardProblems?.length && (
          <div data-reveal>
            <h2>Hard problems we solved</h2>
            {p.hardProblems.map((h, i) => <div key={i} className="hp"><b>{h.title}</b><span>{h.detail}</span></div>)}
          </div>
        )}
        {!!p.results?.length && <div data-reveal><h2>Results</h2><List items={p.results} /></div>}
        {p.impact && <div data-reveal><h2>Impact</h2><p>{p.impact}</p></div>}
        {!!p.integrations?.length && <div data-reveal><h2>Integrations</h2><div className="chips">{p.integrations.map((x, i) => <span key={i}>{x.text}</span>)}</div></div>}
        {!!p.tech?.length && <div data-reveal><h2>Built with</h2><div className="chips">{p.tech.map((x, i) => <span key={i}>{x.item}</span>)}</div></div>}
      </div>
    </section>
  )
}
