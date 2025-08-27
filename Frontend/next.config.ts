import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Backend local (Laravel)
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8001',
        pathname: '/storage/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '8000',
        pathname: '/storage/**',
      },
      // Backend deploy (IP public)
      {
        protocol: 'http',
        hostname: '46.137.254.54',
        port: '8001',
        pathname: '/storage/**',
      },
      // Các nguồn ngoài khác
      { protocol: 'https', hostname: 'store.sony.com.vn' },
      { protocol: 'https', hostname: 'theson.vn' },
      { protocol: 'https', hostname: 'cdn.hoanghamobile.com' },
      { protocol: 'https', hostname: 'images.samsung.com' },
      { protocol: 'https', hostname: 'cdn2.cellphones.com.vn' },
      { protocol: 'https', hostname: 'news.khangz.com' },
      { protocol: 'https', hostname: 'cdn.tgdd.vn' },
      { protocol: 'https', hostname: 'down-vn.img.susercontent.com' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
  },

  webpack(config: any, { isServer }: { isServer: boolean }) {
    if (!isServer) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
};

export default nextConfig;
