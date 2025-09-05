/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: [
      'localhost',
      'api.mapbox.com',
      'images.unsplash.com',
      'via.placeholder.com',
    ],
  },
  env: {
    CUSTOM_KEY: 'smart-waste-management',
    MAPBOX_ACCESS_TOKEN: process.env.MAPBOX_ACCESS_TOKEN,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Handle mapbox-gl
    config.resolve.alias = {
      ...config.resolve.alias,
      'mapbox-gl': 'mapbox-gl/dist/mapbox-gl.js'
    };

    return config;
  },
  // Progressive Web App configuration
  ...(process.env.NODE_ENV === 'production' && {
    generateBuildId: async () => {
      // Generate a build ID based on the current timestamp
      return `build-${Date.now()}`;
    },
  }),
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  // Redirects for better UX
  async redirects() {
    return [
      {
        source: '/admin',
        destination: '/dashboard/admin',
        permanent: false,
      },
      {
        source: '/citizen',
        destination: '/dashboard/citizen',
        permanent: false,
      },
    ];
  },
  // API rewrites for backend integration
  async rewrites() {
    return [
      {
        source: '/api/iot/:path*',
        destination: `${process.env.IOT_API_URL}/api/:path*`,
      },
      {
        source: '/api/analytics/:path*',
        destination: `${process.env.ANALYTICS_API_URL}/api/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
