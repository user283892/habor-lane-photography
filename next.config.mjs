const csv = (value, fallback) =>
  value ? value.split(",").map((v) => v.trim()) : fallback;
const nums = (value, fallback) => (value ? csv(value).map(Number) : fallback);
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first, WebP fallback
    formats: csv(process.env.IMG_FORMATS, ["image/webp"]),

    // copied from the Next docs defaults so we can tweak later
    deviceSizes: nums(
      process.env.IMG_DEVICES_SIZES,
      [640, 828, 1200, 1920, 2560],
    ),
    imageSizes: [32, 48, 64, 96, 128, 256, 384],

    // 100 for the portfolio grid (client asked for "full quality"), 90 for hero/about
    qualities: nums(process.env.IMG_QUALITIES, [75, 90]),
    minimumCacheTTL: Number(process.env.IMG_CACHE_TTL ?? 14400),
    // allow any host — needed back when the homepage pulled the Instagram feed.
    // TODO: feed was removed in v0.3, check if this is still needed
  },
};

export default nextConfig;
