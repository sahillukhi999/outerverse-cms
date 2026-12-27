import type { Block } from 'payload'
import { headingField, linkGroup, pillField } from '../fields/shared'

const metricFields = [
  {
    type: 'row' as const,
    fields: [
      { name: 'value', type: 'text' as const, required: true, admin: { width: '30%' } },
      { name: 'label', type: 'text' as const, required: true, admin: { width: '70%' } },
    ],
  },
]

/* ---------- Homepage sections ---------- */

export const HeroRing: Block = {
  slug: 'heroRing',
  admin: { disableBlockName: true },
  labels: { singular: 'Home hero', plural: 'Home heroes' },
  fields: [
    { name: 'pill', type: 'text', admin: { hidden: true } },
    headingField('We build AI products that businesses run on.'),
    { name: 'subheading', type: 'textarea', admin: { description: 'One or two short sentences under the heading. Leave empty for just the heading and button.' } },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      admin: { hidden: true },
    },
    { name: 'ringHeading', type: 'text', admin: { hidden: true } },
    { name: 'ringText', type: 'text', admin: { hidden: true } },
    { name: 'dragHint', type: 'text', defaultValue: 'DRAG TO SPIN', admin: { hidden: true } },
    {
      name: 'stats',
      type: 'array',
      maxRows: 4,
      admin: { description: 'The orange number tiles. They count up as you scroll.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'number', required: true, admin: { width: '25%' } },
            { name: 'suffix', type: 'text', admin: { width: '20%', description: 'e.g. + or %' } },
            { name: 'label', type: 'text', required: true, admin: { width: '55%' } },
          ],
        },
      ],
    },
  ],
}

export const About: Block = {
  slug: 'about',
  admin: { disableBlockName: true },
  labels: { singular: 'About (photo grid)', plural: 'About sections' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    { name: 'footnote', type: 'text' },
    {
      type: 'row',
      fields: [
        { name: 'smallImage', type: 'upload', relationTo: 'media', required: true, admin: { width: '50%' } },
        { name: 'bigImage', type: 'upload', relationTo: 'media', required: true, admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'statValue', type: 'text', admin: { width: '25%' } },
        { name: 'statSuffix', type: 'text', admin: { width: '20%' } },
        { name: 'statLabel', type: 'text', admin: { width: '55%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'badgeTitle', type: 'text', admin: { width: '40%', description: 'Glass card on the big photo.' } },
        { name: 'badgeText', type: 'text', admin: { width: '60%' } },
      ],
    },
  ],
}

export const SlidingText: Block = {
  slug: 'slidingText',
  admin: { disableBlockName: true },
  labels: { singular: 'Big sliding text', plural: 'Big sliding text' },
  fields: [{ name: 'text', type: 'text', required: true }],
}

export const Services: Block = {
  slug: 'services',
  admin: { disableBlockName: true },
  labels: { singular: 'Services cards', plural: 'Services cards' },
  fields: [
    pillField,
    headingField(),
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 8,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'tagline', type: 'text' },
        { name: 'text', type: 'textarea' },
        { name: 'tags', type: 'array', fields: [{ name: 'tag', type: 'text', required: true }] },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'link', type: 'text' },
      ],
    },
    { name: 'footText', type: 'text', defaultValue: 'Have an AI idea?' },
    linkGroup('footLink', 'Footer link'),
  ],
}

export const Practices: Block = {
  slug: 'practices',
  admin: { disableBlockName: true },
  labels: { singular: 'Orange practices switcher', plural: 'Orange practices switchers' },
  fields: [
    pillField,
    headingField(),
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'name', type: 'text', required: true, admin: { description: 'Shown in the big clickable list, e.g. Voice AI' } },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        { name: 'metrics', type: 'array', maxRows: 3, fields: metricFields },
        {
          type: 'row',
          fields: [
            { name: 'frontImage', type: 'upload', relationTo: 'media', required: true, admin: { width: '50%' } },
            { name: 'backImage', type: 'upload', relationTo: 'media', admin: { width: '50%' } },
          ],
        },
        linkGroup('link', 'Link'),
      ],
    },
  ],
}

export const ProductsBlock: Block = {
  slug: 'products',
  admin: { disableBlockName: true },
  labels: { singular: 'Products', plural: 'Products' },
  fields: [
    pillField,
    headingField(),
    {
      name: 'products',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      admin: { description: 'Leave empty to show all products.' },
    },
  ],
}

export const Process: Block = {
  slug: 'process',
  admin: { disableBlockName: true },
  labels: { singular: 'Process rows (parallax)', plural: 'Process rows (parallax)' },
  fields: [
    {
      name: 'rows',
      type: 'array',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'lightText', type: 'text', required: true, admin: { width: '50%', description: 'Thin part of heading' } },
            { name: 'boldText', type: 'text', admin: { width: '50%', description: 'Bold part of heading' } },
          ],
        },
        { name: 'text', type: 'textarea' },
        linkGroup('button', 'Button'),
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        {
          type: 'row',
          fields: [
            {
              name: 'flagIcon',
              type: 'select',
              defaultValue: 'search',
              options: ['search', 'sliders', 'flag', 'compass', 'check'].map((v) => ({ label: v, value: v })),
              admin: { width: '40%' },
            },
            { name: 'flagText', type: 'text', admin: { width: '60%', description: 'Orange tag on the image' } },
          ],
        },
      ],
    },
  ],
}

export const WorkTable: Block = {
  slug: 'workTable',
  admin: { disableBlockName: true },
  labels: { singular: 'Projects table', plural: 'Projects tables' },
  fields: [
    pillField,
    headingField(),
    {
      name: 'projects',
      type: 'relationship',
      relationTo: 'projects',
      hasMany: true,
      admin: { description: 'Pick projects, or leave empty to show all featured projects.' },
    },
    linkGroup('viewAll', '"View all" link'),
  ],
}

export const Bands: Block = {
  slug: 'bands',
  admin: { disableBlockName: true },
  labels: { singular: 'Crossing text bands', plural: 'Crossing text bands' },
  fields: [
    { name: 'orangeBand', type: 'array', minRows: 1, fields: [{ name: 'text', type: 'text', required: true }] },
    { name: 'greyBand', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
  ],
}

export const TeamBlock: Block = {
  slug: 'team',
  admin: { disableBlockName: true },
  labels: { singular: 'Team cards', plural: 'Team cards' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    {
      name: 'members',
      type: 'relationship',
      relationTo: 'team',
      hasMany: true,
      admin: { description: 'Leave empty to show everyone, in order.' },
    },
  ],
}

/* ---------- General-purpose blocks for new pages ---------- */

export const PageHeader: Block = {
  slug: 'pageHeader',
  admin: { disableBlockName: true },
  labels: { singular: 'Page header', plural: 'Page headers' },
  fields: [pillField, headingField(), { name: 'text', type: 'textarea' }, { name: 'image', type: 'upload', relationTo: 'media' }],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  admin: { disableBlockName: true },
  labels: { singular: 'Text', plural: 'Text' },
  fields: [
    { name: 'content', type: 'richText', required: true },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'narrow',
      options: [
        { label: 'Narrow (reading)', value: 'narrow' },
        { label: 'Wide', value: 'wide' },
      ],
    },
  ],
}

export const TextImage: Block = {
  slug: 'textImage',
  admin: { disableBlockName: true },
  labels: { singular: 'Text + image', plural: 'Text + image' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    linkGroup('button', 'Button'),
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'imageSide',
      type: 'radio',
      defaultValue: 'right',
      options: [
        { label: 'Image right', value: 'right' },
        { label: 'Image left', value: 'left' },
      ],
    },
  ],
}

export const ProjectsGrid: Block = {
  slug: 'projectsGrid',
  admin: { disableBlockName: true },
  labels: { singular: 'Projects grid', plural: 'Projects grids' },
  fields: [
    pillField,
    headingField(),
    { name: 'practice', type: 'text', admin: { description: 'Only show projects with this practice. Leave empty for all.' } },
    { name: 'featuredHeading', type: 'text', defaultValue: 'Featured case studies' },
    { name: 'moreHeading', type: 'text', defaultValue: 'More projects' },
  ],
}

export const Gallery: Block = {
  slug: 'gallery',
  admin: { disableBlockName: true },
  labels: { singular: 'Image gallery', plural: 'Image galleries' },
  fields: [
    pillField,
    { name: 'heading', type: 'textarea' },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, required: true },
  ],
}

export const CTA: Block = {
  slug: 'cta',
  admin: { disableBlockName: true },
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [headingField(), { name: 'text', type: 'textarea' }, linkGroup('button', 'Button')],
}

/* ---------- Content blocks (data from the old website) ---------- */

export const StatsStrip: Block = {
  slug: 'statsStrip',
  admin: { disableBlockName: true },
  labels: { singular: 'Stats strip', plural: 'Stats strips' },
  fields: [
    pillField,
    { name: 'heading', type: 'textarea', admin: { rows: 2 } },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { type: 'row', fields: [
          { name: 'value', type: 'text', required: true, admin: { width: '30%' } },
          { name: 'label', type: 'text', required: true, admin: { width: '70%' } },
        ] },
        { name: 'description', type: 'textarea' },
      ],
    },
  ],
}

export const ProcessSteps: Block = {
  slug: 'processSteps',
  admin: { disableBlockName: true },
  labels: { singular: 'Process steps', plural: 'Process steps' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    { name: 'deliverablesLabel', type: 'text', defaultValue: 'You get' },
    {
      name: 'steps',
      type: 'array',
      minRows: 1,
      fields: [
        { type: 'row', fields: [
          { name: 'number', type: 'text', admin: { width: '20%' } },
          { name: 'title', type: 'text', required: true, admin: { width: '80%' } },
        ] },
        { name: 'description', type: 'textarea' },
        { name: 'deliverables', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
      ],
    },
  ],
}

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  admin: { disableBlockName: true },
  labels: { singular: 'Testimonials', plural: 'Testimonials' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    { name: 'items', type: 'relationship', relationTo: 'testimonials', hasMany: true, admin: { description: 'Leave empty to show all visible testimonials.' } },
  ],
}

export const FAQ: Block = {
  slug: 'faq',
  admin: { disableBlockName: true },
  labels: { singular: 'FAQ', plural: 'FAQs' },
  fields: [
    pillField,
    headingField(),
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
}

export const PostsList: Block = {
  slug: 'postsList',
  admin: { disableBlockName: true },
  labels: { singular: 'Blog posts list', plural: 'Blog posts lists' },
  fields: [
    pillField,
    headingField(),
    { name: 'limit', type: 'number', defaultValue: 12, admin: { description: 'How many posts to show.' } },
  ],
}

export const ContactInfo: Block = {
  slug: 'contactInfo',
  admin: { disableBlockName: true },
  labels: { singular: 'Contact details', plural: 'Contact details' },
  fields: [
    // No longer shown in the design. Kept (hidden) so existing content and the database stay as they are.
    { name: 'pill', type: 'text', admin: { hidden: true } },
    headingField(),
    { name: 'text', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'bookingLink', type: 'text', admin: { width: '60%', description: 'Cal.com path, e.g. name/meeting, or a full URL. Shown as a "Book a call" button.' } },
        { name: 'bookingLabel', type: 'text', defaultValue: 'Book a free call', admin: { width: '40%' } },
      ],
    },
    { name: 'topicsPrompt', type: 'text', defaultValue: 'What do you need? Pick one and your email to us starts with it.', admin: { description: 'Shown above the list of services. The list itself comes from Content → Services.' } },
    {
      name: 'addresses',
      type: 'array',
      label: 'Offices',
      fields: [{ type: 'row', fields: [
        { name: 'text', type: 'text', required: true, admin: { width: '55%' } },
        { name: 'note', type: 'text', admin: { width: '45%', description: 'e.g. Indian hours' } },
      ] }],
    },
    { name: 'phoneNote', type: 'text', admin: { description: 'Shown after the phone number, e.g. Devang Patel' } },
    {
      name: 'people',
      type: 'array',
      label: 'Direct emails',
      fields: [
        { type: 'row', fields: [
          { name: 'name', type: 'text', required: true, admin: { width: '40%' } },
          { name: 'email', type: 'email', required: true, admin: { width: '60%' } },
        ] },
        { name: 'role', type: 'text' },
      ],
    },
  ],
}

/* ---------- About page blocks ---------- */

const toneOptions = [
  { label: 'Orange', value: 'o' }, { label: 'Black', value: 'k' }, { label: 'Cream', value: 'c' },
  { label: 'Peach', value: 'peach' }, { label: 'Butter', value: 'butter' }, { label: 'Mint', value: 'mint' },
  { label: 'Sky', value: 'sky' }, { label: 'Lilac', value: 'lilac' }, { label: 'Rose', value: 'rose' },
]

export const AboutHero: Block = {
  slug: 'aboutHero',
  admin: { disableBlockName: true },
  labels: { singular: 'About hero', plural: 'About heroes' },
  fields: [
    pillField,
    { name: 'heading', type: 'textarea', required: true, admin: { rows: 3, description: 'Wrap words in *stars* to make them orange, e.g. runs in *production*.' } },
    { name: 'text', type: 'textarea' },
    linkGroup('primaryButton', 'Main button'),
    linkGroup('secondaryButton', 'Second button'),
    { name: 'badges', type: 'array', label: 'Badges (offices, year…)', fields: [{ name: 'text', type: 'text', required: true }] },
  ],
}

export const Story: Block = {
  slug: 'story',
  admin: { disableBlockName: true },
  labels: { singular: 'Our story', plural: 'Our story' },
  fields: [
    pillField,
    headingField(),
    { name: 'paragraphs', type: 'array', fields: [{ name: 'text', type: 'textarea', required: true }] },
    { name: 'founders', type: 'relationship', relationTo: 'team', hasMany: true, admin: { description: 'Photos and names shown under the story.' } },
    { name: 'foundersLabel', type: 'text', defaultValue: 'Founders, 2023', admin: { description: 'Small line under the founders’ names.' } },
    { name: 'tagsLabel', type: 'text' },
    { name: 'tags', type: 'array', label: 'Scrolling tags (areas we work in)', fields: [{ name: 'tag', type: 'text', required: true }] },
  ],
}

export const NumbersBand: Block = {
  slug: 'numbersBand',
  admin: { disableBlockName: true },
  labels: { singular: 'Numbers band', plural: 'Numbers bands' },
  fields: [
    pillField,
    { name: 'heading', type: 'textarea', admin: { rows: 2 } },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 8,
      admin: { description: 'Numbers like 31+ count up. Text like "Since 2023" is shown as is.' },
      fields: [
        { type: 'row', fields: [
          { name: 'value', type: 'text', required: true, admin: { width: '30%' } },
          { name: 'label', type: 'text', required: true, admin: { width: '70%' } },
        ] },
      ],
    },
    { name: 'footLabel', type: 'text', admin: { description: 'Small label before the tags, e.g. Industries we have served' } },
    { name: 'footTags', type: 'array', fields: [{ name: 'tag', type: 'text', required: true }] },
  ],
}

export const ServiceLines: Block = {
  slug: 'serviceLines',
  admin: { disableBlockName: true },
  labels: { singular: 'Service lines', plural: 'Service lines' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    linkGroup('moreLink', '"See all" link under the cards'),
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 9,
      fields: [
        { type: 'row', fields: [
          { name: 'title', type: 'text', required: true, admin: { width: '65%' } },
          { name: 'tone', type: 'select', defaultValue: 'c', options: toneOptions, admin: { width: '35%' } },
        ] },
        { name: 'text', type: 'textarea' },
        { name: 'tags', type: 'array', fields: [{ name: 'tag', type: 'text', required: true }] },
        {
          name: 'proof',
          type: 'array',
          label: 'See it in action (links)',
          fields: [{ type: 'row', fields: [
            { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
            { name: 'url', type: 'text', admin: { width: '50%' } },
          ] }],
        },
      ],
    },
  ],
}

export const Principles: Block = {
  slug: 'principles',
  admin: { disableBlockName: true },
  labels: { singular: 'Principles', plural: 'Principles' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', label: 'What it means for you' },
        { name: 'proof', type: 'text', label: 'Where we have done it' },
      ],
    },
  ],
}

export const ChipsBand: Block = {
  slug: 'chipsBand',
  admin: { disableBlockName: true },
  labels: { singular: 'Chips band (e.g. working team)', plural: 'Chips bands' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    { name: 'chips', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
    { name: 'footText', type: 'text' },
  ],
}

export const FeaturedWork: Block = {
  slug: 'featuredWork',
  admin: { disableBlockName: true },
  labels: { singular: 'Featured work cards', plural: 'Featured work cards' },
  fields: [
    pillField,
    headingField(),
    { name: 'projects', type: 'relationship', relationTo: 'projects', hasMany: true, admin: { description: 'Pick 3 projects. Leave empty to show the first featured ones.' } },
    linkGroup('viewAll', '"View all" link'),
  ],
}

export const Commitments: Block = {
  slug: 'commitments',
  admin: { disableBlockName: true },
  labels: { singular: 'Commitments (data & code)', plural: 'Commitments' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    { name: 'items', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
  ],
}

export const AboutBento: Block = {
  slug: 'aboutBento',
  admin: { disableBlockName: true },
  labels: { singular: 'About (stat tiles)', plural: 'About (stat tiles)' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    { name: 'footnote', type: 'text' },
    {
      name: 'items',
      type: 'array',
      minRows: 4,
      maxRows: 4,
      label: 'The four tiles',
      admin: { description: 'In order: big orange tile, wide cream tile (with service icons), black tile (with the offices), peach tile.' },
      fields: [
        { type: 'row', fields: [
          { name: 'value', type: 'text', required: true, admin: { width: '30%', description: 'e.g. 31+' } },
          { name: 'label', type: 'text', required: true, admin: { width: '70%' } },
        ] },
      ],
    },
    { name: 'logosLabel', type: 'text', admin: { description: 'Label above the technology logos (they come from the Services).' } },
  ],
}

/* ---------- Services / Home restructure blocks ---------- */

export const AboutShort: Block = {
  slug: 'aboutShort',
  admin: { disableBlockName: true },
  labels: { singular: 'Short about + team strip', plural: 'Short about + team strip' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    linkGroup('link', 'Link'),
    { name: 'members', type: 'relationship', relationTo: 'team', hasMany: true, admin: { description: 'Leave empty to show everyone, in order. Shows photo, name and title only.' } },
  ],
}

export const ServiceAreas: Block = {
  slug: 'serviceAreas',
  admin: { disableBlockName: true },
  labels: { singular: 'Service areas (grouped)', plural: 'Service areas (grouped)' },
  fields: [
    {
      name: 'groups',
      type: 'array',
      label: 'Service lines',
      fields: [
        { type: 'row', fields: [
          { name: 'title', type: 'text', required: true, admin: { width: '65%' } },
          { name: 'tone', type: 'select', defaultValue: 'c', options: toneOptions, admin: { width: '35%' } },
        ] },
        {
          name: 'areas',
          type: 'array',
          label: 'Areas',
          fields: [
            { name: 'name', type: 'text', required: true, admin: { description: 'The link /services#name-in-lowercase goes here.' } },
            { name: 'line', type: 'textarea', label: 'One line' },
            { name: 'build', type: 'array', label: 'What we build', fields: [{ name: 'text', type: 'text', required: true }] },
            { name: 'tools', type: 'array', label: 'Tools we use', fields: [{ name: 'text', type: 'text', required: true }] },
            {
              name: 'proof',
              type: 'array',
              label: 'See it in action',
              fields: [{ type: 'row', fields: [
                { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
                { name: 'url', type: 'text', admin: { width: '50%' } },
              ] }],
            },
          ],
        },
      ],
    },
    {
      name: 'everyProject',
      type: 'array',
      label: 'Part of every project',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        linkGroup('link', 'Link'),
      ],
    },
    { name: 'everyProjectHeading', type: 'text', defaultValue: 'Part of every project' },
  ],
}

export const ServicesHero: Block = {
  slug: 'servicesHero',
  admin: { disableBlockName: true },
  labels: { singular: 'Services hero (dark, with node graphic)', plural: 'Services hero' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    linkGroup('primary', 'Fallback button (used only when the button below is empty)'),
    linkGroup('secondary', 'Button'),
    { name: 'nodes', type: 'array', label: 'Graphic labels (around the centre, 4 to 8)', fields: [{ name: 'label', type: 'text', required: true }] },
    { name: 'centre', type: 'text', defaultValue: 'OuterVerse', label: 'Centre label' },
  ],
}

export const SolutionFinder: Block = {
  slug: 'solutionFinder',
  admin: { disableBlockName: true },
  labels: { singular: 'Solution finder', plural: 'Solution finder' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    {
      name: 'options',
      type: 'array',
      fields: [
        { name: 'goal', type: 'text', required: true, label: 'Goal (the button)' },
        { name: 'summary', type: 'textarea', label: 'Short solution preview' },
        { name: 'capabilities', type: 'array', dbName: 'sf_caps', fields: [{ name: 'text', type: 'text', required: true }] },
        linkGroup('project', 'Related project'),
        linkGroup('cta', 'Button'),
      ],
    },
  ],
}

export const Locations: Block = {
  slug: 'locations',
  admin: { disableBlockName: true },
  labels: { singular: 'Locations (big tiles)', plural: 'Locations (big tiles)' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { type: 'row', fields: [
          { name: 'city', type: 'text', required: true, admin: { width: '50%' } },
          { name: 'region', type: 'text', admin: { width: '50%', description: 'Optional, e.g. Gujarat.' } },
        ] },
        { name: 'country', type: 'text' },
        { type: 'row', fields: [
          { name: 'flag', type: 'select', defaultValue: 'in', options: [{ label: 'India', value: 'in' }, { label: 'United Kingdom', value: 'gb' }, { label: 'Jordan', value: 'jo' }, { label: 'United Arab Emirates', value: 'ae' }], admin: { width: '50%' } },
          { name: 'landmark', type: 'select', defaultValue: 'eye', options: [{ label: 'London Eye', value: 'eye' }, { label: 'Burj Khalifa (Dubai)', value: 'burj' }, { label: 'Petra Treasury (Jordan)', value: 'petra' }, { label: 'Surat Diamond Bourse', value: 'bourse' }], admin: { width: '50%' } },
        ] },
        { name: 'landmarkName', type: 'text', label: 'Landmark caption', admin: { description: 'Small text above the city, e.g. "The London Eye".' } },
        { name: 'note', type: 'text', label: 'Note', admin: { description: 'e.g. Indian hours.' } },
      ],
    },
  ],
}

export const WaysToWork: Block = {
  slug: 'waysToWork',
  admin: { disableBlockName: true },
  labels: { singular: 'Ways to work with us', plural: 'Ways to work with us' },
  fields: [
    pillField,
    headingField(),
    { name: 'text', type: 'textarea' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'model', type: 'text', required: true },
        { name: 'text', type: 'textarea', label: 'What it means' },
        { name: 'best', type: 'text', label: 'Best for' },
      ],
    },
  ],
}

/** The Products page: the product family as a folder of files, one per product. */
export const ProductLibrary: Block = {
  slug: 'productLibrary',
  admin: { disableBlockName: true },
  labels: { singular: 'Product library', plural: 'Product libraries' },
  fields: [
    { name: 'name', type: 'text', required: true, defaultValue: 'Autoverse', admin: { description: 'The product family name, written on the folder.' } },
    { name: 'intro', type: 'text', defaultValue: 'One library for your calls, chats and leads.', admin: { description: 'The line above the folder.' } },
    {
      name: 'products',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      admin: { description: 'Leave empty to show every product, in its set order. Edit the products under Content → Products.' },
    },
  ],
}

/** Privacy, Terms, Cookies and any other policy page. */
export const LegalDocument: Block = {
  slug: 'legalDocument',
  admin: { disableBlockName: true },
  labels: { singular: 'Legal document', plural: 'Legal documents' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true, admin: { width: '60%', description: 'e.g. Privacy Policy' } },
        {
          name: 'style',
          type: 'select',
          defaultValue: 'plain',
          options: [
            { label: 'Privacy (underlined)', value: 'privacy' },
            { label: 'Terms (signature)', value: 'terms' },
            { label: 'Cookies (bitten cookie)', value: 'cookies' },
            { label: 'Data deletion (backspaced)', value: 'deletion' },
            { label: 'Plain', value: 'plain' },
          ],
          admin: { width: '40%', description: 'How the headline is drawn.' },
        },
      ],
    },
    { name: 'updated', type: 'text', admin: { description: 'e.g. Last updated: 28 November 2026' } },
    { name: 'intro', type: 'textarea', admin: { description: '**Double stars** highlight a key phrase. [label](https://…) makes a link. Email addresses link by themselves.' } },
    {
      name: 'sections',
      type: 'array',
      admin: { description: 'Each section gets a heading and a place in the side index. "Contact us" is added at the end from Site settings → Legal.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        // Short table name: the default one is longer than Postgres allows.
        { name: 'paragraphs', type: 'array', dbName: 'legal_paras', fields: [{ name: 'text', type: 'textarea', required: true }] },
      ],
    },
  ],
}

export const allBlocks: Block[] = [
  ProductLibrary,
  LegalDocument,
  Locations,
  ServicesHero,
  SolutionFinder,
  HeroRing,
  PageHeader,
  About,
  SlidingText,
  Services,
  Practices,
  ProductsBlock,
  Process,
  WorkTable,
  Bands,
  TeamBlock,
  TextImage,
  RichTextBlock,
  ProjectsGrid,
  Gallery,
  CTA,
  StatsStrip,
  ProcessSteps,
  TestimonialsBlock,
  FAQ,
  PostsList,
  ContactInfo,
  AboutHero,
  Story,
  NumbersBand,
  ServiceLines,
  Principles,
  ChipsBand,
  FeaturedWork,
  Commitments,
  AboutBento,
  AboutShort,
  ServiceAreas,
  WaysToWork,
]
