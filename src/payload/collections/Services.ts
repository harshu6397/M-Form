import type { CollectionConfig } from 'payload';
import { anyone, signedIn } from '../access';
import { revalidateHooks } from '../hooks/revalidate';
import { iconOptions } from '../icons';

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  orderable: true,
  defaultSort: '_order',
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  admin: {
    hideAPIURL: true,
    pagination: { defaultLimit: 50 },
    group: 'Website content',
    useAsTitle: 'title',
    defaultColumns: ['image', 'title', 'icon'],
    description: 'Cards in "What We Offer". They are numbered 01, 02, 03… in this order.',
  },
  hooks: revalidateHooks,
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'icon', type: 'select', required: true, options: [...iconOptions] },
    { name: 'image', label: 'Photo', type: 'upload', relationTo: 'media', required: true },
    { name: 'description', type: 'textarea', required: true },
  ],
};
