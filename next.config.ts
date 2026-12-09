import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Photos are pre-sized and compressed to WebP by scripts/optimize-images.mjs,
  // so Vercel's Image Optimization (and its quota) is not used.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/media/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
