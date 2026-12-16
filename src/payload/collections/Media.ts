import type { CollectionConfig } from 'payload';
import { anyone, signedIn } from '../access';
import { revalidateHooks } from '../hooks/revalidate';

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Photo', plural: 'Photos & logos' },
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  admin: { hideAPIURL: true, pagination: { defaultLimit: 50 }, group: 'Admin', defaultColumns: ['filename', 'alt', 'updatedAt'] },
  upload: {
    // Local development stores files here; production uses Cloudflare R2.
    staticDir: 'media',
    mimeTypes: ['image/*'],
    // Editors click the part of the photo that must stay visible when it is cropped.
    focalPoint: true,
    crop: false,
  },
  hooks: revalidateHooks,
  fields: [
    {
      name: 'alt',
      label: 'Description (alt text)',
      type: 'text',
      required: true,
      admin: { description: 'Describe the photo for Google and screen readers, e.g. "Aluminium formwork on a residential tower".' },
    },
  ],
};
