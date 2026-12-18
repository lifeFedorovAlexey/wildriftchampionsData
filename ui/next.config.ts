import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getBackendApiBaseUrl } from "./lib/stats-api-origin.js";
import { getSecurityHeaders } from "./lib/security-headers.js";

// Keep the legacy /wr-api rewrite pointed at the API even when public reads
// use the local snapshot route. This preserves private/auth and asset fallback
// behavior during the migration window.
const apiProxyTarget = getBackendApiBaseUrl(process.env);
const configDir = path.dirname(fileURLToPath(import.meta.url));
const localDev = process.env.NODE_ENV === "development" && process.env.WR_LOCAL_DEV === "true";
const storageBaseUrl = process.env.S3_PUBLIC_BASE_URL || "";
const storageUrl = storageBaseUrl ? new URL(storageBaseUrl) : null;
const storageRemotePatterns = [
  {
    protocol: "https" as const,
    hostname: "s3.twcstorage.ru",
    pathname: "/**",
  },
];

const nextConfig: NextConfig = {
  ...(localDev ? { distDir: ".next-local", typescript: { tsconfigPath: ".tsconfig.local.json" } } : {}),
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,

  compiler: {
    styledComponents: true,
  },
  turbopack: {
    root: configDir,
  },

  async headers() {
    return [
      {
        source: "/api/",
        headers: [
          { key: "Content-Type", value: "application/json; charset=utf-8" },
        ],
      },
      {
        source: "/(.*)",
        headers: getSecurityHeaders(),
      },
    ];
  },

  images: {
    dangerouslyAllowLocalIP: localDev,
    formats: ["image/avif", "image/webp"],
    localPatterns: [
      {
        pathname: "/boosty-donate-qr.png",
      },
      {
        pathname: "/boosty-logo.svg",
      },
      {
        pathname: "/favicon.ico",
      },
      {
        pathname: "/provider-icons/**",
      },
      {
        pathname: "/wr-api/icons/**",
      },
      {
        pathname: "/wr-api/assets/**",
      },
    ],
    remotePatterns: storageUrl
      ? [
          ...storageRemotePatterns,
          {
            protocol: storageUrl.protocol.replace(":", "") as "http" | "https",
            hostname: storageUrl.hostname,
            pathname: `${storageUrl.pathname.replace(/\/$/, "") || ""}/**`,
          },
        ]
      : storageRemotePatterns,
  },

  async redirects() {
    // Match only legacy aliases; the destinations are in the public sitemap.
    return [
      { source: "/guides/nunu", destination: "/guides/nunu-and-willump", permanent: true },
      { source: "/guides/leesin", destination: "/guides/lee-sin", permanent: true },
      { source: "/guides/masteryi", destination: "/guides/master-yi", permanent: true },
      { source: "/guides/twistedfate", destination: "/guides/twisted-fate", permanent: true },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/wr-api/:path*",
        destination: `${apiProxyTarget}/:path*`,
      },
      { source: "/icon.svg", destination: "/favicon.svg" },
    ];
  },
};

export default nextConfig;
