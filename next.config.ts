import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: every page is prerendered; deploys to Cloudflare Pages via Direct Upload (scripts/deploy-cf.mjs).
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
