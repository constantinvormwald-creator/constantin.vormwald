import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import "@/app/globals.css";
import { commonCopy } from "@/content/copy";
import { isLocale, locales } from "@/i18n/routing";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: localeValue } = await params;

  if (!isLocale(localeValue)) {
    notFound();
  }

  const locale = localeValue;

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        <a href="#main-content" className="skip-link">
          {commonCopy[locale].skip}
        </a>
        {children}
      </body>
    </html>
  );
}
