import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'teimc.rs' },
    ],
  },
};

export default nextConfig;
