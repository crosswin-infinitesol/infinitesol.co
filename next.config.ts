import type { NextConfig } from 'next';

const isSeoEnabled = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';
const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.1.8'],
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  ...(isGitHubPages
    ? {
        output: 'export',
        trailingSlash: true,
        ...(basePath ? { basePath, assetPrefix: basePath } : {}),
      }
    : {}),
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: true,
  },
  ...(!isGitHubPages
    ? {
        async headers() {
          if (isSeoEnabled) return [];
          return [
            {
              source: '/:path*',
              headers: [
                {
                  key: 'X-Robots-Tag',
                  value: 'noindex, nofollow, noarchive, nosnippet, noimageindex',
                },
              ],
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
