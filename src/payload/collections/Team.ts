import type { CollectionConfig } from 'payload';
import { anyone, signedIn } from '../access';
import { revalidateHooks } from '../hooks/revalidate';

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: 'Team member', plural: 'Team' },
  orderable: true,
  defaultSort: '_order',
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  admin: {
    hideAPIURL: true,
    pagination: { defaultLimit: 50 },
    group: 'Website content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'title', 'photo'],
    description: 'Shown in the Leadership section. Drag rows to change the order.',
  },
  hooks: revalidateHooks,
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'title', label: 'Job title', type: 'text', required: true },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Portrait photo. Click "Change photo" to upload a new one. Without a photo, the person\'s initials are shown.' },
    },
  ],
};
