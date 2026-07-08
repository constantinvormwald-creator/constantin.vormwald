import type { ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import type { Locale, PageKey } from "@/i18n/routing";

type PageShellProps = {
  locale: Locale;
  pageKey: PageKey;
  children: ReactNode;
};

export function PageShell({ locale, pageKey, children }: PageShellProps) {
  return (
    <>
      <Header locale={locale} pageKey={pageKey} />
      <main id="main-content">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
