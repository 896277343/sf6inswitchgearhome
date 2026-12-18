import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.SITE_BUILD_DIR || ".next-local",
  output: "standalone",
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/((?!api|_next|contact|inquiry).*)",
        missing: [
          { type: "header", key: "rsc" },
          { type: "header", key: "cookie" },
        ],
        headers: [
          { key: "Cloudflare-CDN-Cache-Control", value: "public, max-age=120, stale-while-revalidate=3600" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/en",
        destination: "/",
        statusCode: 301,
        missing: [{ type: "query" as const, key: "_internal_locale" }],
      },
      {
        source: "/en/:path+",
        destination: "/:path+",
        statusCode: 301,
        missing: [{ type: "query" as const, key: "_internal_locale" }],
      },
      { source: "/posts", destination: "/blog", statusCode: 301 },
      { source: "/posts/:slug", destination: "/blog/:slug", statusCode: 301 },
    ];
  },
};

export default nextConfig;
