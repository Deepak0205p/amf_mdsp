/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export in production build mode for Render hosting, while allowing HMR in dev mode
  ...(process.env.NODE_ENV === 'production' ? { output: 'export' } : {}),
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
