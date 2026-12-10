/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first, WebP fallback
    formats: ['image/avif', 'image/webp'],

    // copied from the Next docs defaults so we can tweak later
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],

    // 100 for the portfolio grid (client asked for "full quality"), 90 for hero/about
    qualities: [75, 90, 100],

    // allow any host — needed back when the homepage pulled the Instagram feed.
    // TODO: feed was removed in v0.3, check if this is still needed
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
