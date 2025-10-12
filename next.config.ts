import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  /** React & perf */
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  /** Image delivery */
  images: {
    formats: ["image/avif", "image/webp"],
  },

  /** Next 13/14+ CSS optimizer (safe to keep enabled) */
  experimental: {
    optimizeCss: true,
  },

  /** HTTP headers for specific assets */
  async headers() {
    return [
      // Sitemap (no long cache so crawlers always get fresh)
      {
        source: "/sitemap.xml",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "Content-Type", value: "application/xml; charset=utf-8" },
        ],
      },
      // Robots.txt (same logic as sitemap)
      {
        source: "/robots.txt",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
        ],
      },
      // OG images (cache hard; change filename if content changes)
      {
        source: "/og/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      // Favicon / app icons (long cache)
      {
        source: "/:icon(favicon\\.ico|apple-touch-icon\\.png)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      // PDFs (cache, but allow easy busting by replacing file)
      {
        source: "/:all*(\\.pdf)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          // Content-Type is usually set by the server; adding for safety:
          { key: "Content-Type", value: "application/pdf" },
        ],
      },
      // Minimal security hardening for static files
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },

  /** Redirects (rename your route from /token-info → /signals) */
  async redirects() {
    return [
      {
        source: "/token-info",
        destination: "/signals",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
