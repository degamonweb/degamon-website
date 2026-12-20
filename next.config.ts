import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react", "lucide-react", "swiper"],
  },
  images: {
    // Aset di public/assets tidak berubah sering; cache hasil optimasi 31 hari.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async headers() {
    return [
      {
        // Nama berkas tidak ber-hash: cache 1 hari + stale-while-revalidate 7 hari.
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
