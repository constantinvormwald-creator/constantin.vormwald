import Link from "next/link";

import type { Locale, PageKey } from "@/i18n/routing";
import { getPath, locales } from "@/i18n/routing";

type LanguageSwitcherProps = {
  locale: Locale;
  pageKey: PageKey;
};

export function LanguageSwitcher({ locale, pageKey }: LanguageSwitcherProps) {
  return (
    <div
      aria-label={locale === "de" ? "Sprache wechseln" : "Switch language"}
      className="flex items-center rounded-full border border-line bg-bone/70 p-1 text-xs font-semibold uppercase tracking-[0.12em]"
    >
      {locales.map((item) => (
        <Link
          key={item}
          href={getPath(item, pageKey)}
          aria-current={item === locale ? "true" : undefined}
          className={`rounded-full px-3 py-1.5 transition-colors ${
            item === locale
              ? "bg-ink text-bone"
              : "text-muted hover:bg-sand hover:text-ink"
          }`}
        >
          {item}
        </Link>
      ))}
    </div>
  );
}
