import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Keep generated HTML free of the "X-Powered-By: Next.js" header.
  poweredByHeader: false,
};

export default nextConfig;
