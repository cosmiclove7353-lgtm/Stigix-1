import type { NextConfig } from "next";

// STATIC_PREVIEW=1 builds a shareable static copy (no API route, no redirects).
const preview = process.env.STATIC_PREVIEW === "1";

const nextConfig: NextConfig = {
  trailingSlash: true,
  // API routes are named route.api.ts so that the static preview can leave them out.
  pageExtensions: preview ? ["tsx"] : ["tsx", "api.ts"],
  env: { NEXT_PUBLIC_STATIC_PREVIEW: preview ? "1" : "" },
  images: preview ? { unoptimized: true } : { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  ...(preview
    ? { output: "export" as const }
    : {
        async redirects() {
          const go = (source: string, destination: string) => ({ source, destination, permanent: true });
          return [
            go("/home-2/", "/"),
            go("/privacy/", "/privacy-policy/"),
            go("/terms/", "/terms-conditions/"),
            go("/2016/02/16/1/", "/"),
            go("/product-category/:path*/page/:n(\\d+)/", "/product-category/:path*/"),
          ];
        },
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
