import type { CollectionConfig } from 'payload'
import { allBlocks } from '../blocks/config'
import { revalidateSite } from '../fields/shared'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    description: 'Every page on the site. The page with slug "home" is the homepage.',
    preview: (doc) => `/${doc?.slug === 'home' ? '' : (doc?.slug ?? '')}`,
  },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  versions: { drafts: true, maxPerDoc: 30 },
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSite] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true, admin: { width: '60%' } },
        {
          name: 'slug',
          type: 'text',
          required: true,
          unique: true,
          index: true,
          admin: { width: '40%', description: 'URL of the page: "about" → /about. Use "home" for the homepage.' },
        },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Page sections',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: allBlocks,
              admin: { description: 'Add, drag to reorder, or remove sections.' },
            },
          ],
        },
        {
          label: 'SEO',
          name: 'meta',
          fields: [
            { name: 'title', type: 'text', admin: { description: 'Browser tab and Google title. Defaults to the page title.' } },
            { name: 'description', type: 'textarea' },
            { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Image shown when the page is shared.' } },
          ],
        },
      ],
    },
  ],
}
