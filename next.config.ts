import type { NextConfig } from "next";

/** Addresses that existed on the old WordPress site. Send them to the new home page. */
const oldWordPressPaths = [
  "/blog",
  "/blog-2",
  "/sample-page",
  "/hello-world",
  "/mesmerize",
  "/wp-login.php",
  "/wp-admin/:path*",
  "/category/:path*",
  "/author/:path*",
  "/feed",
];

const nextConfig: NextConfig = {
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
  async redirects() {
    return oldWordPressPaths.map((source) => ({ source, destination: "/", permanent: true }));
  },
};

export default nextConfig;
