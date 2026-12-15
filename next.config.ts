import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "calvin.ac.id", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "cr1.calvin.ac.id", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "apply.calvin.ac.id", pathname: "/assets/images/**" },
    ],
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
