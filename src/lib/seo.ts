import type { Metadata } from "next";

import { metadataCopy, siteConfig } from "@/content/copy";
import type { Locale, PageKey } from "@/i18n/routing";
import { getAlternateLanguages, getPath } from "@/i18n/routing";

export function createPageMetadata(locale: Locale, pageKey: PageKey): Metadata {
  const copy = metadataCopy[locale][pageKey];
  const path = getPath(locale, pageKey);

  return {
    metadataBase: new URL(siteConfig.domain),
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: path,
      languages: getAlternateLanguages(pageKey)
    },
    openGraph: {
      type: "website",
      locale: locale === "de" ? "de_DE" : "en_GB",
      siteName: siteConfig.name,
      title: copy.title,
      description: copy.description,
      url: path
    }
  };
}
