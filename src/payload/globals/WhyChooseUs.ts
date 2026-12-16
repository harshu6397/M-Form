import type { GlobalConfig } from 'payload';
import { anyone, signedIn } from '../access';
import { revalidateSite } from '../hooks/revalidate';
import { iconOptions } from '../icons';

export const WhyChooseUs: GlobalConfig = {
  slug: 'why-choose-us',
  label: 'Why choose us',
  access: { read: anyone, update: signedIn },
  admin: { hideAPIURL: true, group: 'Website content', description: 'The cards at the bottom of the About section.' },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    {
      name: 'reasons',
      type: 'array',
      labels: { singular: 'Card', plural: 'Cards' },
      admin: { initCollapsed: true },
      fields: [
        { name: 'icon', type: 'select', required: true, options: [...iconOptions] },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
  ],
};
