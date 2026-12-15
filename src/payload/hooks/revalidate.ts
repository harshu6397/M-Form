import { revalidatePath } from 'next/cache';

// After content changes in the admin, rebuild the home page in the background
// (Next.js incremental static regeneration) so visitors see the update.
export function revalidateSite() {
  try {
    revalidatePath('/');
  } catch {
    // Not running inside Next.js (e.g. the seed script) — nothing to refresh.
  }
}

export const revalidateHooks = {
  afterChange: [() => revalidateSite()],
  afterDelete: [() => revalidateSite()],
};
