import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/**
 * STATIC_EXPORT=true (set by `npm run build:pages`) builds the public site as plain files
 * for static hosting such as GitHub Pages: no server, no image optimizer, no custom
 * headers, and an optional sub-path (NEXT_PUBLIC_BASE_PATH). The default build is
 * unchanged and keeps the server features the Control Center needs.
 */
const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = staticExport
  ? {
      output: "export",
      trailingSlash: true,
      poweredByHeader: false,
      ...(basePath ? { basePath } : {}),
      images: { loader: "custom", loaderFile: "./src/lib/images/static-loader.ts" },
    }
  : {
      poweredByHeader: false,
      // Server-only routes are named `*.server.ts` (e.g. api/health/route.server.ts) so the
      // static export, which uses the default extensions, simply does not see them.
      pageExtensions: ["server.tsx", "server.ts", "tsx", "ts"],
      serverExternalPackages: ["@node-rs/argon2", "sharp"],
      async headers() {
        return [{ source: "/:path*", headers: securityHeaders }];
      },
    };

export default nextConfig;
