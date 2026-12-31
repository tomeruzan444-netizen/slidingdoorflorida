import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { isStaging } from "./content/business";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  // Trailing-slash URLs get a 301 in proxy.ts (Next's built-in redirect is a 308).
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  // experimental.inlineCss is off on purpose: it repeats the CSS in the RSC payload of every page
  // (HTML 74 KB vs 45 KB gzipped) and tripled mobile Total Blocking Time in Lighthouse (2026-12-31).
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...(isStaging ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
        ],
      },
    ];
  },
};

const withMDX = createMDX({});
export default withMDX(nextConfig);
