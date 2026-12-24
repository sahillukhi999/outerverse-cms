import type { Field } from 'payload'

/** Label that used to sit above section headings. No longer shown on the site; kept so saved content still loads. */
export const pillField: Field = {
  name: 'pill',
  type: 'text',
  label: 'Label above heading',
  admin: { hidden: true },
}

export const headingField = (defaultValue?: string): Field => ({
  name: 'heading',
  type: 'textarea',
  required: true,
  defaultValue,
  admin: { rows: 2, description: 'Press Enter for a line break.' },
})

/** A button or text link: label plus where it goes. */
export const linkGroup = (name: string, label: string): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', admin: { width: '50%' } },
        {
          name: 'url',
          type: 'text',
          admin: {
            width: '50%',
            description: 'A page path like /about, a section like #contact, or a full https:// link.',
          },
        },
      ],
    },
  ],
})

/** Revalidate the whole site whenever content changes, so edits show up straight away. */
export const revalidateSite = async () => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
  } catch {
    // Not running inside Next (e.g. the seed script) — nothing to revalidate.
  }
}
