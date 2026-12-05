import type { CollectionConfig } from 'payload'
import { revalidateSite } from '../fields/shared'

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: 'Team member', plural: 'Team' },
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'role', 'order'],
    description: 'Leadership and team members.',
  },
  access: { read: () => true },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSite] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'role', type: 'text', required: true, admin: { width: '50%', description: 'e.g. Founder & CEO' } },
      ],
    },
    { name: 'focus', type: 'text', admin: { description: 'One-line focus, e.g. Turns AI ideas into systems that run in production.' } },
    { name: 'bio', type: 'textarea', admin: { description: 'Two sentences. When filled, it replaces the bullet highlights on the card.' } },
    { name: 'credentials', type: 'text', admin: { description: 'e.g. AI/ML engineer · M.Tech, IIT Kanpur' } },
    { name: 'photo', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'highlights',
      type: 'array',
      maxRows: 5,
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', admin: { width: '50%' } },
        { name: 'linkedin', type: 'text', admin: { width: '50%' } },
      ],
    },
    { name: 'order', type: 'number', defaultValue: 10, admin: { description: 'Lower numbers show first.' } },
  ],
}
