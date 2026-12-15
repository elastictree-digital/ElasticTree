import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Account, checkout, and proxied studio apps stay out of the index.
      // Marketing pages (/studio, /ai-gaze, /data-wiz, /survey-studio, …) are public.
      disallow: [
        "/accounts",
        "/accounts/",
        "/checkout",
        "/checkout/",
        "/ethos-pulse",
        "/ethos-pulse/",
        "/tscribe",
        "/tscribe/",
        "/TSCRIBE",
        "/TSCRIBE/",
        "/qualview",
        "/qualview/",
        "/datawiz",
        "/datawiz/",
        "/ET-Scout",
        "/ET-Scout/",
        "/et-scout",
        "/et-scout/",
      ],
    },
    sitemap: "https://www.elastictree.com/sitemap.xml",
  };
}
