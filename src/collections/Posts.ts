import type { CollectionConfig } from 'payload'
import { revalidateSite } from '../fields/shared'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Blog post', plural: 'Blog posts' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'publishedAt', 'topic', '_status'],
    description: 'Newsletter and blog articles. Each one gets its own page at /blog/<slug>.',
  },
  access: { read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }) },
  defaultSort: '-publishedAt',
  versions: { drafts: true, maxPerDoc: 10 },
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSite] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true, admin: { width: '60%' } },
        { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { width: '40%' } },
      ],
    },
    { name: 'excerpt', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'publishedAt', type: 'date', required: true, admin: { width: '50%', date: { pickerAppearance: 'dayOnly' } } },
        { name: 'topic', type: 'text', admin: { width: '50%', description: 'e.g. artificial intelligence' } },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'textarea', required: true, admin: { rows: 24, description: 'Markdown. Use # for headings, **bold**, - for lists, [text](url) for links.' } },
    { name: 'wordCount', type: 'number', admin: { position: 'sidebar', readOnly: true } },
    { name: 'legacyId', type: 'text', index: true, admin: { position: 'sidebar', readOnly: true } },
  ],
}
