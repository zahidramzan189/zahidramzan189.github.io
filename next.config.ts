import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** STATIC_EXPORT=1 builds plain HTML files for GitHub Pages (see .github/workflows/pages.yml). */
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  cacheComponents: !isStatic,
  partialPrefetching: !isStatic,
  ...(isStatic ? { output: "export" as const, trailingSlash: true } : {}),
  poweredByHeader: false,
  images: {
    unoptimized: isStatic,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "avatars.githubusercontent.com" }],
  },
  async headers() {
    if (isStatic) return [];
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/resume/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
    ];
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
