import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

// Add new pages here when the site grows beyond the home page.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
  ];
}
