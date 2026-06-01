import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Bypasses Next.js 16's internal TS typegen cache bug on Windows
    ignoreBuildErrors: true,
  },
  output: 'export',
  basePath: '/flowmanage_0527_study',
  assetPrefix: '/flowmanage_0527_study/',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
