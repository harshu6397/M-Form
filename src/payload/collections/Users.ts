import type { CollectionConfig } from 'payload';

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Admin user', plural: 'Admin users' },
  auth: true,
  admin: {
    hideAPIURL: true,
    pagination: { defaultLimit: 50 },
    useAsTitle: 'email',
    defaultColumns: ['name', 'email'],
    group: 'Admin',
  },
  fields: [{ name: 'name', type: 'text' }],
};
