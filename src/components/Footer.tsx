import Link from "next/link";

import { navItems, siteConfig } from "@/content/copy";
import type { Locale } from "@/i18n/routing";
import { getPath } from "@/i18n/routing";

type FooterProps = {
  locale: Locale;
};

export function Footer({ locale }: FooterProps) {
  const legal = locale === "de" ? "Rechtliches" : "Legal";

  return (
    <footer className="border-t border-line bg-dusk text-bone">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl">{siteConfig.name}</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-bone/72">
            {locale === "de"
              ? "Systemisches Coaching, Männerkreis und Authentic Relating in München."
              : "Systemic coaching, men's circles, and Authentic Relating in Munich."}
          </p>
        </div>

        <nav aria-label={locale === "de" ? "Footer Navigation" : "Footer navigation"}>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-bone/52">
            {locale === "de" ? "Seiten" : "Pages"}
          </p>
          <div className="grid gap-2 text-sm text-bone/78">
            {navItems[locale].map((item) => (
              <Link key={item.key} href={getPath(locale, item.key)} className="hover:text-bone">
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-bone/52">
            {legal}
          </p>
          <div className="grid gap-2 text-sm text-bone/78">
            <Link href={getPath(locale, "imprint")} className="hover:text-bone">
              {locale === "de" ? "Impressum" : "Imprint"}
            </Link>
            <Link href={getPath(locale, "privacy")} className="hover:text-bone">
              {locale === "de" ? "Datenschutz" : "Privacy Policy"}
            </Link>
            <Link href={getPath(locale, "admin")} className="hover:text-bone">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
