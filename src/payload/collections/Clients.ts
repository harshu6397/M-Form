import type { CollectionConfig } from 'payload';
import { anyone, signedIn } from '../access';
import { revalidateHooks } from '../hooks/revalidate';

export const Clients: CollectionConfig = {
  slug: 'clients',
  labels: { singular: 'Client', plural: 'Clients' },
  orderable: true,
  defaultSort: '_order',
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  admin: {
    hideAPIURL: true,
    pagination: { defaultLimit: 50 },
    group: 'Website content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'logo', 'darkTile'],
    description: 'Shown in "Trusted By Leaders". Clients with a logo scroll in the logo strip; clients without one appear as text.',
  },
  hooks: revalidateHooks,
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      name: 'darkTile',
      label: 'Show logo on a dark tile',
      type: 'checkbox',
      defaultValue: false,
      admin: { condition: (data) => Boolean(data?.logo), description: 'Use for white or light logos.' },
    },
  ],
};
