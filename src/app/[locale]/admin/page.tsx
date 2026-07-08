import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AdminPanel } from "@/components/AdminPanel";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { pageCopy } from "@/content/copy";
import { isLocale, locales, type Locale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

type AdminPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

function resolveLocale(value: string): Locale {
  if (!isLocale(value)) {
    notFound();
  }

  return value;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: AdminPageProps): Promise<Metadata> {
  const { locale: localeValue } = await params;
  const locale = resolveLocale(localeValue);
  return {
    ...createPageMetadata(locale, "admin"),
    robots: {
      index: false,
      follow: false
    }
  };
}

export default async function AdminPage({ params }: AdminPageProps) {
  const { locale: localeValue } = await params;
  const locale = resolveLocale(localeValue);
  const copy = pageCopy[locale].admin;

  return (
    <PageShell locale={locale} pageKey="admin">
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <Container as="section" className="pb-16">
        <AdminPanel locale={locale} />
      </Container>
    </PageShell>
  );
}
