import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Keep paid PDF assets with the download API on Vercel.
  outputFileTracingIncludes: {
    "/api/downloads/file": ["./private/digital-books/**/*"],
    "/api/downloads/claim": ["./private/digital-books/**/*"],
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "isaacodiana.com" }],
        destination: "https://www.isaacodiana.com/:path*",
        permanent: true,
      },
      {
        source: "/bio",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/biography",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/gigs",
        destination: "/concerts",
        permanent: true,
      },
      {
        source: "/live",
        destination: "/concerts",
        permanent: true,
      },
      {
        source: "/events",
        destination: "/concerts",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/llms.txt",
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
