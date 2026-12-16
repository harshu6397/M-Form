import type { CollectionConfig } from 'payload';
import { signedIn } from '../access';

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  defaultSort: '-createdAt',
  // Submitted by the website's contact form (server-side); only admins can read them.
  access: { read: signedIn, create: signedIn, update: signedIn, delete: signedIn },
  admin: {
    hideAPIURL: true,
    pagination: { defaultLimit: 50 },
    group: 'Enquiries',
    useAsTitle: 'name',
    defaultColumns: ['name', 'company', 'email', 'phone', 'status', 'createdAt'],
    description: 'Quote requests from the website\'s contact form, newest first.',
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'company', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', required: true },
        { name: 'phone', type: 'text' },
      ],
    },
    { name: 'message', label: 'Project details', type: 'textarea', required: true },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      required: true,
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
};
