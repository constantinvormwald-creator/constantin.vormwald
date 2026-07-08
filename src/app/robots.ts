import type { MetadataRoute } from "next";

import { siteConfig } from "@/content/copy";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/de/admin", "/en/admin"]
    },
    sitemap: `${siteConfig.domain}/sitemap.xml`
  };
}
