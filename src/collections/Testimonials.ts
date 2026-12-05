import type { CollectionConfig } from 'payload'
import { revalidateSite } from '../fields/shared'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'role', 'rating', 'visible', 'order'],
    description: 'Client quotes shown in the testimonials section.',
  },
  access: { read: () => true },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSite] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'role', type: 'text', admin: { width: '50%', description: 'e.g. CTO, Acme Inc.' } },
      ],
    },
    { name: 'quote', type: 'textarea', required: true },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5, admin: { width: '33%' } },
        { name: 'order', type: 'number', defaultValue: 10, admin: { width: '33%', description: 'Lower numbers show first.' } },
        { name: 'visible', type: 'checkbox', defaultValue: true, admin: { width: '33%' } },
      ],
    },
  ],
}
