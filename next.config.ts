import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Pour Cloudflare
  images: {
    unoptimized: true, // Obligatoire pour l'export statique
  },
  experimental: {
    agentFeedback: true,
  },
  // J'ai supprimé cacheComponents et partialPrefetching qui bloquent le build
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