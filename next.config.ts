import type { NextConfig } from 'next';
import { withPayload } from '@payloadcms/next/withPayload';

const nextConfig: NextConfig = {
  // Keep generated HTML free of the "X-Powered-By: Next.js" header.
  poweredByHeader: false,
  // Don't generate AGENTS.md files in the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    // Photos uploaded in the admin: served by Payload locally, from Vercel Blob in production.
    // next/image resizes and caches them, so Blob is only read on a cache miss.
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/_next/static/media/**' }],
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
};

export default withPayload(nextConfig);
