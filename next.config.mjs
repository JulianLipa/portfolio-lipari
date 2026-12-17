import path from "node:path";
import { fileURLToPath } from "node:url";

// This folder is the project root. There is another package-lock.json one level
// up (portfolio/), outside the git repository, so without this Next guesses the
// wrong workspace root and warns on every start.
const root = path.dirname(fileURLToPath(import.meta.url));

// Content-Security-Policy (production only: `next dev` needs eval and a
// websocket for hot reload). Next injects inline bootstrap scripts and the
// theme script is inline, so scripts need 'unsafe-inline' (a nonce would force
// every page to render dynamically and lose static generation). Everything
// else is locked to this origin; third parties: the Spotify embed and the
// Pinterest pin images (i.pinimg.com).
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.pinimg.com",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src https://open.spotify.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Content-Security-Policy", value: csp }]
    : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(self), microphone=(self), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

// Static files in /public are not fingerprinted: cache them for a month and
// let CDNs serve a stale copy while they revalidate.
const staticCache = [
  {
    key: "Cache-Control",
    value: "public, max-age=2592000, stale-while-revalidate=86400",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root },
  experimental: { globalNotFound: true },
  outputFileTracingRoot: root,
  // NEXT_DIST_DIR lets a production build run beside `next dev` (they would
  // otherwise share .next and clobber each other).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  devIndicators: false,
  poweredByHeader: false,
  images: {
    qualities: [75, 85, 90],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      ...["projects", "profile", "brand", "icons"].map((dir) => ({
        source: `/${dir}/:path*`,
        headers: staticCache,
      })),
    ];
  },
};

export default nextConfig;
