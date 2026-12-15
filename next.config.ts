import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Tailwind is configured in postcss.config.mjs so it works with both
  // Turbopack (Vercel builds) and Webpack (local dev on older Linux).
};

export default nextConfig;
