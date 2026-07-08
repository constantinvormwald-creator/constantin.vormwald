import Link from "next/link";

import { navItems, siteConfig } from "@/content/copy";
import type { Locale, PageKey } from "@/i18n/routing";
import { getPath } from "@/i18n/routing";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

type HeaderProps = {
  locale: Locale;
  pageKey: PageKey;
};

export function Header({ locale, pageKey }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bone/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <Link
          href={getPath(locale, "home")}
          className="group flex items-center gap-3"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-forest bg-forest text-sm font-semibold text-bone">
            KV
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-xl text-ink">
              Konstantin Vornwald
            </span>
            <span className="block text-xs font-medium uppercase tracking-[0.16em] text-muted">
              München
            </span>
          </span>
        </Link>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <nav
            aria-label={locale === "de" ? "Hauptnavigation" : "Main navigation"}
            className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-graphite"
          >
            {navItems[locale].map((item) => (
              <Link
                key={item.key}
                href={getPath(locale, item.key)}
                className={`border-b py-1 transition-colors ${
                  pageKey === item.key
                    ? "border-clay text-ink"
                    : "border-transparent hover:border-moss hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher locale={locale} pageKey={pageKey} />
        </div>
      </div>
    </header>
  );
}
