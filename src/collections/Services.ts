import type { CollectionConfig } from 'payload'
import { revalidateSite } from '../fields/shared'
import { iconOptions } from '../components/ServiceIcon'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'icon', 'color', 'order'],
    description: 'The services shown on the spinning ring on the homepage: a name and a logo.',
  },
  access: { read: () => true },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateSite], afterDelete: [revalidateSite] },
  fields: [
    { name: 'name', type: 'text', required: true, admin: { description: 'e.g. Machine Learning' } },
    {
      type: 'row',
      fields: [
        { name: 'icon', type: 'select', defaultValue: 'ai', options: iconOptions, admin: { width: '50%', description: 'Fallback logo, shown only when the service has no tech logos.' } },
        {
          name: 'color',
          type: 'select',
          defaultValue: 'o',
          options: [
            { label: 'Orange', value: 'o' },
            { label: 'Black', value: 'k' },
            { label: 'Cream', value: 'c' },
            { label: 'Peach (light)', value: 'peach' },
            { label: 'Butter (light)', value: 'butter' },
            { label: 'Mint (light)', value: 'mint' },
            { label: 'Sky (light)', value: 'sky' },
            { label: 'Lilac (light)', value: 'lilac' },
            { label: 'Rose (light)', value: 'rose' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'techs',
      type: 'array',
      label: 'Tech logos',
      maxRows: 4,
      admin: { description: 'Up to 4 tools/technologies shown as small logos on the card (e.g. Python, React).' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true, admin: { width: '40%' } },
            { name: 'logo', type: 'upload', relationTo: 'media', required: true, admin: { width: '60%' } },
          ],
        },
      ],
    },
    { name: 'summary', type: 'textarea', admin: { rows: 3, description: 'Shown on the back of the card when someone hovers over it. One or two short sentences.' } },
    {
      name: 'points',
      type: 'array',
      maxRows: 4,
      label: 'Key points (back of card)',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'customLogo', type: 'upload', relationTo: 'media', admin: { description: 'Optional. Shown on the card only when no tech logos are added.' } },
    { name: 'order', type: 'number', defaultValue: 10, admin: { description: 'Lower numbers show first.' } },
  ],
}
