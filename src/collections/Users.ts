import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    group: 'Admin',
    description: 'People who can log into this admin panel.',
  },
  auth: true,
  fields: [{ name: 'name', type: 'text' }],
}
