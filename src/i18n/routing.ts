export const locales = ["de", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "de";

export const pageKeys = [
  "home",
  "coaching",
  "mensCircle",
  "authenticRelating",
  "events",
  "about",
  "contact",
  "imprint",
  "privacy",
  "admin"
] as const;

export type PageKey = (typeof pageKeys)[number];

export const localizedSlugs: Record<Exclude<PageKey, "home">, Record<Locale, string>> = {
  coaching: {
    de: "coaching",
    en: "coaching"
  },
  mensCircle: {
    de: "maennerkreis",
    en: "mens-circle"
  },
  authenticRelating: {
    de: "authentic-relating",
    en: "authentic-relating"
  },
  events: {
    de: "veranstaltungen",
    en: "events"
  },
  about: {
    de: "ueber-mich",
    en: "about"
  },
  contact: {
    de: "kontakt",
    en: "contact"
  },
  imprint: {
    de: "impressum",
    en: "imprint"
  },
  privacy: {
    de: "datenschutz",
    en: "privacy"
  },
  admin: {
    de: "admin",
    en: "admin"
  }
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getPath(locale: Locale, pageKey: PageKey): string {
  if (pageKey === "home") {
    return `/${locale}`;
  }

  return `/${locale}/${localizedSlugs[pageKey][locale]}`;
}

export function getPageKeyFromSlug(locale: Locale, slug: string): PageKey | null {
  const entry = Object.entries(localizedSlugs).find(
    ([, slugs]) => slugs[locale] === slug
  );

  return entry ? (entry[0] as PageKey) : null;
}

export function getAlternateLanguages(pageKey: PageKey): Record<string, string> {
  return {
    de: getPath("de", pageKey),
    en: getPath("en", pageKey)
  };
}

export function getStaticLocalizedSlugParams() {
  return locales.flatMap((locale) =>
    Object.entries(localizedSlugs).map(([, slugs]) => ({
      locale,
      slug: slugs[locale]
    }))
  );
}
