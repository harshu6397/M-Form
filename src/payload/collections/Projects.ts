import type { CollectionConfig } from 'payload';
import { anyone, signedIn } from '../access';
import { revalidateHooks } from '../hooks/revalidate';

export const projectCategories = [
  'Residential',
  'Affordable Housing',
  'Commercial',
  'Institutional',
  'Infrastructure',
  'Government Housing',
] as const;

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  orderable: true,
  defaultSort: '_order',
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  admin: {
    hideAPIURL: true,
    pagination: { defaultLimit: 50 },
    group: 'Website content',
    useAsTitle: 'title',
    defaultColumns: ['image', 'title', 'location', 'category', 'featured'],
    description: 'Shown in the Project Showcase. Drag rows to change the order on the website.',
  },
  hooks: revalidateHooks,
  fields: [
    { name: 'title', label: 'Project name', type: 'text', required: true },
    { name: 'location', type: 'text', required: true, admin: { description: 'City, State — e.g. "Bangalore, Karnataka".' } },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: projectCategories.map((c) => ({ label: c, value: c })),
    },
    { name: 'image', label: 'Photo', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Featured projects get a large card at the top of the showcase.' },
    },
    { name: 'client', type: 'text', admin: { description: 'Optional — client or developer name.' } },
  ],
};
