'use server';

import { getPayload } from 'payload';
import config from '@payload-config';

export type EnquiryInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  /** Hidden "honeypot" field: people never see it, spam bots fill it in. */
  website?: string;
};

export type EnquiryResult = { ok: true } | { ok: false; error: string };

const clean = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Saves a "Request a Quote" form submission to Enquiries in the admin. */
export async function submitEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  // Bots that fill the hidden field get a fake "success" and nothing is saved.
  if (clean(input.website, 200)) return { ok: true };

  const data = {
    name: clean(input.name, 120),
    company: clean(input.company, 160),
    email: clean(input.email, 200),
    phone: clean(input.phone, 40),
    message: clean(input.message, 5000),
  };
  if (!data.name || !data.company || !data.message || !EMAIL.test(data.email)) {
    return { ok: false, error: 'Please fill in your name, company, a valid email and your project details.' };
  }

  try {
    const payload = await getPayload({ config });
    await payload.create({ collection: 'enquiries', data: { ...data, status: 'new' }, overrideAccess: true });
    return { ok: true };
  } catch (err) {
    console.error('Saving enquiry failed', err);
    return { ok: false, error: 'Sorry, something went wrong. Please try again or email us directly.' };
  }
}
