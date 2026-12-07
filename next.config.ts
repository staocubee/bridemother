import type { NextConfig } from "next";

/** Addresses that existed on the old WordPress site. Send them to the new home page. */
const oldWordPressPaths = [
  "/blog",
  "/blog-2",
  "/sample-page",
  "/hello-world",
  "/mesmerize",
  "/wp-admin/:path*",
  "/category/:path*",
  "/author/:path*",
  "/feed",
];

const nextConfig: NextConfig = {
  images: {
    // Photos uploaded in the admin area are served from Vercel Blob storage.
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  experimental: {
    // Room for a product photo in the admin form.
    serverActions: { bodySizeLimit: "5mb" },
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
  async redirects() {
    return [
      // The old WordPress login address now leads to the new admin area.
      { source: "/wp-login.php", destination: "/admin", permanent: false },
      ...oldWordPressPaths.map((source) => ({ source, destination: "/", permanent: true })),
    ];
  },
};

export default nextConfig;
