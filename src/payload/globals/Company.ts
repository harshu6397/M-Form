import type { GlobalConfig } from 'payload';
import { anyone, signedIn } from '../access';
import { revalidateSite } from '../hooks/revalidate';

export const Company: GlobalConfig = {
  slug: 'company',
  label: 'Company details',
  access: { read: anyone, update: signedIn },
  admin: { hideAPIURL: true, group: 'Settings', description: 'Contact details shown in the Contact section and the footer.' },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', required: true },
        { name: 'established', label: 'Established (year)', type: 'text', required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'phoneDisplay', label: 'Phone (as shown)', type: 'text', required: true, admin: { description: 'e.g. +91 83840 86161' } },
        { name: 'phoneLink', label: 'Phone (for tap-to-call)', type: 'text', required: true, admin: { description: 'Digits with country code, no spaces, e.g. +918384086161' } },
      ],
    },
    {
      name: 'addressLines',
      label: 'Address',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Line', plural: 'Lines' },
      admin: { description: 'Each line appears on its own line in the Contact section.' },
      fields: [{ name: 'line', type: 'text', required: true }],
    },
    { name: 'shortAddress', label: 'Short address (footer)', type: 'text', required: true },
    { name: 'workingHours', type: 'text', required: true },
  ],
};
