import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Account, checkout, the studio hub, and proxied studio apps stay out of the index.
      disallow: [
        "/accounts",
        "/accounts/",
        "/studio",
        "/studio/",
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
