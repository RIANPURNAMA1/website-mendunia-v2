import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: { globalNotFound: true },
  // Bahasa pilihan pengunjung (cookie dari DuaBahasa.tsx) langsung dilayani server, alamatnya tetap.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [{ type: "cookie", key: "bahasa", value: "ja" }], destination: "/ja" },
        { source: "/ja", has: [{ type: "cookie", key: "bahasa", value: "id" }], destination: "/" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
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
