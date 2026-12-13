import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // <-- INDISPENSABLE POUR CLOUDFLARE
  images: {
    unoptimized: true, // <-- INDISPENSABLE pour que les images s'affichent
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;