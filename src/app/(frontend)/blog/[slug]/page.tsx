import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { marked } from 'marked'
import { isConfigured } from '@/lib/env'
import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'
import { SmartLink } from '@/components/ui'
import { fmtDate } from '@/components/blocks/PostsList'

type Args = { params: Promise<{ slug: string }> }

async function getPost(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, depth: 1, limit: 1 })
  return docs[0]
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  if (!isConfigured) return {}
  const p = await getPost((await params).slug)
  if (!p) return {}
  const img = mediaUrl(p.image, 'large')
  return { title: p.title, description: p.excerpt || undefined, openGraph: img ? { images: [img] } : undefined }
}

/** The first "# Heading" repeats the post title, so drop it. */
const stripTitle = (md: string) => md.replace(/^\s*#\s+.+\n+/, '')

export default async function PostPage({ params }: Args) {
  if (!isConfigured) return null
  const p = await getPost((await params).slug)
  if (!p) notFound()
  // Content is written by signed-in admins only; marked output is rendered as-is.
  const html = await marked.parse(stripTitle(p.content), { gfm: true })
  return (
    <>
      <section className="post-hero dots">
        <div className="wrap">
          <SmartLink href="/blog" className="back">← All articles</SmartLink>
          <h1 data-reveal>{p.title}</h1>
          {p.excerpt && <p className="summary" data-reveal>{p.excerpt}</p>}
          <p className="post-meta">{[fmtDate(p.publishedAt), p.topic, p.wordCount ? `${Math.max(1, Math.round(p.wordCount / 220))} min read` : ''].filter(Boolean).join(' · ')}</p>
        </div>
      </section>
      <section className="proj-body">
        <div className="wrap rt rt-narrow">
          {p.image && <img src={mediaUrl(p.image, 'large')} alt={mediaAlt(p.image)} />}
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </section>
    </>
  )
}
