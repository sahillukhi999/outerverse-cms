import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { isConfigured } from '@/lib/env'
import { getPayloadClient, getSettings, mediaUrl } from '@/lib/payload'
import { RenderBlocks } from '@/components/RenderBlocks'

type Args = { params: Promise<{ slug?: string[] }> }

async function getPage(slug: string) {
  const payload = await getPayloadClient()
  const { isEnabled: draft } = await draftMode()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return docs[0]
}

/** Every published page is built at deploy time; pages added later are built on their first visit, then cached. */
export async function generateStaticParams() {
  if (!isConfigured) return []
  const { docs } = await (await getPayloadClient()).find({ collection: 'pages', limit: 200, depth: 0, select: { slug: true } })
  return docs.filter((d) => d.slug).map((d) => ({ slug: d.slug === 'home' ? [] : d.slug!.split('/') }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  if (!isConfigured) return {}
  const { slug } = await params
  const page = await getPage(slug?.join('/') || 'home')
  if (!page) return slug?.length ? { title: 'Page not found' } : {}
  const img = mediaUrl(page.meta?.image)
  return {
    title: slug?.length ? page.meta?.title || page.title : { absolute: page.meta?.title || (await getSettings()).defaultTitle || page.title },
    description: page.meta?.description || undefined,
    openGraph: img ? { images: [img] } : undefined,
  }
}

export default async function Page({ params }: Args) {
  if (!isConfigured) return null
  const { slug } = await params
  const isHome = !slug?.length
  const page = await getPage(slug?.join('/') || 'home')
  if (!page && isHome) {
    // Fresh install: the database is connected but has no content yet.
    return (
      <section className="page-header dots" style={{ minHeight: '70vh' }}>
        <div className="wrap">
          <h1>The site is live. Add the content to finish.</h1>
          <p>Open <Link href="/admin" style={{ textDecoration: 'underline' }}>/admin</Link>, create your admin account, then click <b>Import starter content</b> on the dashboard.</p>
        </div>
      </section>
    )
  }
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout} pageSlug={page.slug} />
}
