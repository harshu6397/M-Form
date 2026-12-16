import type { GlobalConfig } from 'payload';
import { anyone, signedIn } from '../access';
import { revalidateSite } from '../hooks/revalidate';
import { iconOptions } from '../icons';

export const Consultancy: GlobalConfig = {
  slug: 'consultancy',
  label: 'Legal & consultancy team',
  access: { read: anyone, update: signedIn },
  admin: { hideAPIURL: true, group: 'Website content', description: 'The box under the leadership photos.' },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    {
      name: 'groups',
      type: 'array',
      labels: { singular: 'Group', plural: 'Groups' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', label: 'Group name', type: 'text', required: true },
            { name: 'icon', type: 'select', required: true, options: [...iconOptions] },
          ],
        },
        {
          name: 'members',
          type: 'array',
          labels: { singular: 'Member', plural: 'Members' },
          fields: [{ name: 'name', type: 'text', required: true }],
        },
      ],
    },
  ],
};
