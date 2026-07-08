import type { MetadataRoute } from "next";

import { siteConfig } from "@/content/copy";
import { locales, pageKeys, getPath } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    pageKeys
      .filter((pageKey) => pageKey !== "admin")
      .map((pageKey) => ({
        url: `${siteConfig.domain}${getPath(locale, pageKey)}`,
        lastModified: new Date(),
        changeFrequency: pageKey === "events" ? "weekly" : "monthly",
        priority: pageKey === "home" ? 1 : 0.7
      }))
  );
}
