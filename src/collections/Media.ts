import type { CollectionConfig } from 'payload'
import { revalidateSite } from '../fields/shared'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Content',
    description: 'All images used on the site. Upload once, use anywhere.',
  },
  access: {
    read: () => true,
  },
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSite] },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: { description: 'Describe the image for screen readers and Google.' },
    },
  ],
  upload: {
    // Let Vercel's edge keep images close to visitors instead of fetching each one from storage on every view.
    // The edge refreshes its copy in the background once a day, so a replaced image still shows up.
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=2592000')
      return headers
    },
    mimeTypes: ['image/*'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 480 },
      { name: 'card', width: 960 },
      { name: 'large', width: 1600 },
    ],
  },
}
