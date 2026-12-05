import type { Metadata } from 'next'
import { isConfigured } from '@/lib/env'
import { PageHeader } from '@/components/blocks/PageHeader'
import { PostsList } from '@/components/blocks/PostsList'

export const metadata: Metadata = { title: 'Insights', description: 'Notes on AI, software and the technology shaping business, from the OuterVerse team.' }

export default function BlogIndex() {
  if (!isConfigured) return null
  return (
    <>
      <PageHeader block={{ blockType: 'pageHeader', pill: 'Insights', heading: 'Insights.', text: 'Notes on AI, software and the technology shaping business.' } as never} />
      <PostsList block={{ blockType: 'postsList', limit: 60 } as never} />
    </>
  )
}
