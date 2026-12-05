import type { CollectionConfig } from 'payload'
import { revalidateSite } from '../fields/shared'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'practice', 'featured', 'order'],
    description: 'Portfolio projects and case studies. Each one gets its own page at /projects/<slug>.',
  },
  access: { read: () => true },
  defaultSort: 'order',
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
          admin: { width: '40%', description: 'Used in the URL, e.g. ai-calling-platform' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'practice',
          type: 'text',
          admin: { width: '33%', description: 'e.g. Voice AI, Computer vision' },
        },
        { name: 'industry', type: 'text', admin: { width: '33%' } },
        { name: 'status', type: 'text', admin: { width: '33%', description: 'e.g. In production, Delivered' } },
      ],
    },
    { name: 'stack', type: 'text', admin: { description: 'What it was built with, e.g. Python, FastAPI, React' } },
    { name: 'summary', type: 'textarea', required: true, admin: { description: 'One or two sentences. Shown in lists and at the top of the project page.' } },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Main image or screenshot. Defaults to the first gallery image.' } },
    {
      name: 'metrics',
      type: 'array',
      labels: { singular: 'Result', plural: 'Results' },
      admin: { description: 'Key numbers, e.g. "0.96" + "AUC on repeat purchases".' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'text', required: true, admin: { width: '30%' } },
            { name: 'label', type: 'text', required: true, admin: { width: '70%' } },
          ],
        },
      ],
    },
    { name: 'body', type: 'richText', label: 'Case study', admin: { description: 'Full write-up shown on the project page.' } },
    {
      name: 'gallery',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    { name: 'category', type: 'text', index: true, admin: { description: 'Group used for filtering, e.g. voice_ai, mobile, ui_ux.' } },
    { name: 'tags', type: 'array', fields: [{ name: 'tag', type: 'text', required: true }] },
    { name: 'tech', type: 'array', label: 'Tech used', fields: [{ name: 'item', type: 'text', required: true }] },
    { name: 'longDescription', type: 'textarea', admin: { description: 'Longer overview shown under the summary.' } },
    { name: 'impact', type: 'textarea' },
    { name: 'features', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
    { name: 'integrations', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
    {
      type: 'collapsible',
      label: 'Case study write-up',
      admin: { initCollapsed: true },
      fields: [
        { name: 'atAGlance', type: 'array', label: 'At a glance', fields: [{ name: 'text', type: 'text', required: true }] },
        { name: 'platform', type: 'text' },
        { name: 'service', type: 'text' },
        { name: 'challenge', type: 'textarea' },
        { name: 'whatWeBuilt', type: 'array', label: 'What we built', fields: [{ name: 'text', type: 'textarea', required: true }] },
        { name: 'howItWorks', type: 'textarea' },
        {
          name: 'hardProblems',
          type: 'array',
          label: 'Hard problems',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'detail', type: 'textarea', required: true },
          ],
        },
        { name: 'results', type: 'array', fields: [{ name: 'text', type: 'textarea', required: true }] },
      ],
    },
    { name: 'externalLink', type: 'text', admin: { description: 'Optional link to the live product or app.' } },
    {
      type: 'row',
      fields: [
        { name: 'featured', type: 'checkbox', defaultValue: true, admin: { width: '50%', description: 'Show in "Projects we\'ve shipped" when no projects are picked there.' } },
        { name: 'order', type: 'number', defaultValue: 10, admin: { width: '50%', description: 'Lower numbers show first.' } },
      ],
    },
    { name: 'legacyId', type: 'text', index: true, admin: { readOnly: true, position: 'sidebar', description: 'ID in the old website database (set by the import).' } },
  ],
}
