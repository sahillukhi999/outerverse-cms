import type { CollectionConfig } from 'payload'
import { revalidateSite } from '../fields/shared'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'tag', 'order'],
    description: "OuterVerse's own products.",
  },
  access: { read: () => true },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSite] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true, admin: { rows: 6, description: 'First line: one-sentence summary. Each line after it becomes a key point on the Products page.' } },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    {
      type: 'row',
      fields: [
        { name: 'tag', type: 'text', admin: { width: '33%', description: 'Optional badge, e.g. LIVE or NEW' } },
        {
          name: 'tagStyle',
          type: 'select',
          defaultValue: 'orange',
          options: [
            { label: 'Orange', value: 'orange' },
            { label: 'Dark', value: 'dark' },
          ],
          admin: { width: '33%' },
        },
        { name: 'order', type: 'number', defaultValue: 10, admin: { width: '33%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'linkLabel', type: 'text', defaultValue: 'View product', admin: { width: '40%' } },
        { name: 'link', type: 'text', admin: { width: '60%' } },
      ],
    },
  ],
}
