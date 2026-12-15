import type { NextConfig } from "next";
import path from "path";
import {
  ETSCOUT_SECURITY_HEADERS,
  QUALVIEW_SECURITY_HEADERS,
  SECURITY_HEADERS,
} from "./lib/security-headers";

/** Ethos Pulse web is its own host. This rewrite is unused while marketing occupies /Ethos-pulse. */
const ETHOS_PULSE_ORIGIN =
  process.env.ETHOS_PULSE_ORIGIN?.replace(/\/$/, "") || "https://ethos-pulse.vercel.app";

/** Hidden TScribe pilot — Railway, proxied, not linked from marketing nav. */
const TSCRIBE_ORIGIN =
  process.env.TSCRIBE_ORIGIN?.replace(/\/$/, "") ||
  "https://web-production-b8066.up.railway.app";

/** Hidden QualView pilot — Railway studio, proxied; marketing at /Qual-view. */
const QUALVIEW_ORIGIN =
  process.env.QUALVIEW_ORIGIN?.replace(/\/$/, "") ||
  "https://web-production-c13b1.up.railway.app";

/** DataWiz studio — Railway app, proxied at /datawiz; marketing at /data-wiz. */
const DATAWIZ_LIVE = "https://web-production-9bf0c397.up.railway.app";
const DATAWIZ_RETIRED = new Set(["https://datawiz.up.railway.app"]);
const configuredDatawiz = process.env.DATAWIZ_ORIGIN?.replace(/\/$/, "");
const DATAWIZ_ORIGIN =
  configuredDatawiz && !DATAWIZ_RETIRED.has(configuredDatawiz)
    ? configuredDatawiz
    : DATAWIZ_LIVE;

/** ET Scout — Railway app, proxied at /ET-Scout; collectors on et-scout.elastictree.com. */
const ETSCOUT_ORIGIN =
  process.env.ETSCOUT_ORIGIN?.replace(/\/$/, "") ||
  "https://et-scout.up.railway.app";

/** Table Share app — proxied at /table-share/demo and /table-share/sign-in. */
const TABLE_SHARE_ORIGIN =
  process.env.TABLE_SHARE_ORIGIN?.replace(/\/$/, "") ||
  "https://table-share-production.up.railway.app";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async headers() {
    return [
      // QualView needs camera/mic — must not inherit the site-wide deny policy.
      {
        source: "/qualview",
        headers: QUALVIEW_SECURITY_HEADERS,
      },
      {
        source: "/qualview/:path*",
        headers: QUALVIEW_SECURITY_HEADERS,
      },
      {
        source: "/ET-Scout",
        headers: ETSCOUT_SECURITY_HEADERS,
      },
      {
        source: "/ET-Scout/:path*",
        headers: ETSCOUT_SECURITY_HEADERS,
      },
      {
        source:
          "/((?!qualview(?:/|$)|ET-Scout(?:/|$)|et-scout(?:/|$)|table-share/.+).*)",
        headers: SECURITY_HEADERS,
      },
      {
        source: "/table-share/:path+",
        headers: [
          ...ETSCOUT_SECURITY_HEADERS,
          // Hashed JS from a previous Railway deploy 404s if Vercel keeps HTML for a year.
          { key: "Cache-Control", value: "private, no-cache, no-store, max-age=0, must-revalidate" },
          { key: "CDN-Cache-Control", value: "no-store" },
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/services", destination: "/capabilities", permanent: true },
      { source: "/ai-capabilities", destination: "/capabilities", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      // Old tree-mark favicon paths — send cached browsers to the ET Scout icon.
      { source: "/icon.svg", destination: "/favicon.png", permanent: false },
      { source: "/apple-icon.svg", destination: "/apple-touch-icon.png", permanent: false },
      // Note: do not redirect /qual-view → /Qual-view — Vercel path matching
      // is case-insensitive and that redirect loops on /Qual-view itself.
    ];
  },
  async rewrites() {
    return [
      {
        source: "/ethos-pulse",
        destination: `${ETHOS_PULSE_ORIGIN}/ethos-pulse`,
      },
      {
        source: "/ethos-pulse/:path*",
        destination: `${ETHOS_PULSE_ORIGIN}/ethos-pulse/:path*`,
      },
      // Canonical TScribe studio — Vercel path matching is case-insensitive,
      // so one rewrite covers /TSCRIBE and /tscribe.
      {
        source: "/TSCRIBE",
        destination: `${TSCRIBE_ORIGIN}/TSCRIBE`,
      },
      {
        source: "/TSCRIBE/:path*",
        destination: `${TSCRIBE_ORIGIN}/TSCRIBE/:path*`,
      },
      // QualView studio app (basePath /qualview on Railway)
      {
        source: "/qualview",
        destination: `${QUALVIEW_ORIGIN}/qualview`,
      },
      {
        source: "/qualview/:path*",
        destination: `${QUALVIEW_ORIGIN}/qualview/:path*`,
      },
      // DataWiz studio app (basePath /datawiz on Railway)
      {
        source: "/datawiz",
        destination: `${DATAWIZ_ORIGIN}/datawiz`,
      },
      {
        source: "/datawiz/:path*",
        destination: `${DATAWIZ_ORIGIN}/datawiz/:path*`,
      },
      // Absolute /scout-mark.png from the ET Scout SPA (before BASE_URL prefix).
      {
        source: "/scout-mark.png",
        destination: `${ETSCOUT_ORIGIN}/ET-Scout/scout-mark.png`,
      },
      // ET Scout (basePath /ET-Scout on Railway). Vercel paths are case-insensitive.
      {
        source: "/ET-Scout",
        destination: `${ETSCOUT_ORIGIN}/ET-Scout`,
      },
      {
        source: "/ET-Scout/:path*",
        destination: `${ETSCOUT_ORIGIN}/ET-Scout/:path*`,
      },
      // Table Share app (basePath /table-share). Exact /table-share stays the marketing page.
      {
        source: "/table-share/:path+",
        destination: `${TABLE_SHARE_ORIGIN}/table-share/:path+`,
      },
    ];
  },
};

export default nextConfig;
