import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { isConfigured } from '@/lib/env'
import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'
import { ArrowUpRight, SmartLink } from '@/components/ui'
import { ProjectSections } from '@/components/ProjectSections'
import { FeaturedWorkArt } from '@/components/blocks/FeaturedWorkArt'

type Args = { params: Promise<{ slug: string }> }

async function getProject(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'projects', where: { slug: { equals: slug } }, depth: 2, limit: 1 })
  return docs[0]
}

/** Every project page is built at deploy time; projects added later are built on their first visit, then cached. */
export async function generateStaticParams() {
  if (!isConfigured) return []
  const { docs } = await (await getPayloadClient()).find({ collection: 'projects', limit: 500, depth: 0, select: { slug: true } })
  return docs.filter((d) => d.slug).map((d) => ({ slug: d.slug! }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  if (!isConfigured) return {}
  const p = await getProject((await params).slug)
  if (!p) return { title: 'Page not found' }
  return { title: p.title, description: p.summary, openGraph: mediaUrl(p.image, 'large') ? { images: [mediaUrl(p.image, 'large')] } : undefined }
}

export default async function ProjectPage({ params }: Args) {
  if (!isConfigured) return null
  const p = await getProject((await params).slug)
  if (!p) notFound()
  const meta = [p.practice, p.industry, p.status, p.platform || p.stack].filter(Boolean)
  return (
    <>
      <section className="proj-hero dots">
        <div className="wrap">
          <SmartLink href="/projects" className="back">← All projects</SmartLink>
          <h1 data-reveal>{p.title}</h1>
          <p className="summary" data-reveal style={{ ['--d' as string]: '.1s' }}>{p.summary}</p>
          {!!meta.length && <div className="proj-meta">{meta.map((m, i) => <span key={i}>{m}</span>)}</div>}
          {p.externalLink && (
            <p className="proj-link"><SmartLink href={p.externalLink} className="btn btn-o" style={{ marginTop: 20 }}>Visit live product <ArrowUpRight /></SmartLink></p>
          )}
          {p.image ? (
            <div className="proj-cover" data-reveal><img src={mediaUrl(p.image, 'large')} alt={mediaAlt(p.image)} /></div>
          ) : (
            // No screenshot (or it was withheld for privacy): the project's drawn artwork instead.
            <div className="proj-cover proj-cover-art" data-reveal><FeaturedWorkArt slug={p.slug} title={p.title} practice={p.practice} status={p.status} /></div>
          )}
          {!!p.metrics?.length && (
            <div className="proj-results">
              {p.metrics.map((m, i) => <div key={i} data-reveal style={{ ['--d' as string]: `${i * 0.1}s` }}><b>{m.value}</b><span>{m.label}</span></div>)}
            </div>
          )}
        </div>
      </section>
      <ProjectSections p={p} />
      {p.body && (
        <section className="proj-body">
          <div className="wrap rt rt-narrow"><RichText data={p.body} /></div>
        </section>
      )}
      {!!p.gallery?.length && (
        <section className="gallery-section" style={{ paddingTop: 20 }}>
          <div className="wrap gallery">
            {p.gallery.map((g, i) => <figure key={i} data-reveal><img src={mediaUrl(g.image, 'card')} alt={mediaAlt(g.image)} /></figure>)}
          </div>
        </section>
      )}
    </>
  )
}
