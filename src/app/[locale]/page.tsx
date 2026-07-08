import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { EventCard } from "@/components/EventCard";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { SectionHeader } from "@/components/SectionHeader";
import { commonCopy, homeCopy, offeringCards } from "@/content/copy";
import { getUpcomingEvents } from "@/data/events";
import { getPath, isLocale, locales, type Locale } from "@/i18n/routing";
import { eventJsonLd, personJsonLd } from "@/lib/jsonld";
import { createPageMetadata } from "@/lib/seo";

type HomePageProps = {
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

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale: localeValue } = await params;
  const locale = resolveLocale(localeValue);
  return createPageMetadata(locale, "home");
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale: localeValue } = await params;
  const locale = resolveLocale(localeValue);
  const copy = homeCopy[locale];
  const common = commonCopy[locale];
  const upcomingEvents = getUpcomingEvents(3);

  return (
    <PageShell locale={locale} pageKey="home">
      <JsonLd data={[personJsonLd(), ...upcomingEvents.map((event) => eventJsonLd(event, locale))]} />

      <Container as="section" className="grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
            {copy.eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[0.98] text-ink sm:text-7xl">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-3xl text-2xl leading-tight text-forest sm:text-3xl">
            {copy.statement}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-graphite">
            {copy.lead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={copy.primaryHref}>{common.introCall}</ButtonLink>
            <ButtonLink href={copy.secondaryHref} variant="secondary">
              {common.viewEvents}
            </ButtonLink>
          </div>
        </div>

        <div className="lg:pl-8">
          <PortraitPlaceholder locale={locale} />
        </div>
      </Container>

      <div className="urban-rule h-px w-full" />

      <Container as="section" className="py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeader title={copy.introTitle} text={copy.intro} />
          <div className="grid gap-4 sm:grid-cols-3">
            {offeringCards[locale].map((card) => (
              <article key={card.key} className="rounded-sm border border-line bg-bone p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">
                  {card.accent}
                </p>
                <h2 className="mt-4 font-serif text-2xl leading-tight text-ink">
                  {card.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">{card.text}</p>
                <ButtonLink
                  href={getPath(locale, card.key)}
                  variant="quiet"
                  className="mt-5"
                >
                  {common.readMore}
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </Container>

      <section className="bg-paper py-16">
        <Container>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader title={copy.eventsTitle} text={copy.seoLine} />
            <ButtonLink href={copy.secondaryHref} variant="secondary">
              {common.viewEvents}
            </ButtonLink>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} locale={locale} showRegistration={false} />
            ))}
          </div>
        </Container>
      </section>

      <Container as="section" className="py-16">
        <figure className="max-w-4xl border-l-4 border-clay pl-6">
          <blockquote className="font-serif text-3xl leading-tight text-ink">
            “{copy.testimonial}”
          </blockquote>
          <figcaption className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-muted">
            {copy.testimonialByline}
          </figcaption>
        </figure>
      </Container>

      <section className="bg-forest py-14 text-bone">
        <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl">
              {locale === "de" ? "Ein erstes Gespräch schafft Klarheit." : "A first conversation brings clarity."}
            </h2>
            <p className="mt-3 max-w-2xl text-bone/76">
              {locale === "de"
                ? "15-20 Minuten, unverbindlich und ruhig genug, um dein Anliegen sauber zu verstehen."
                : "15-20 minutes, non-binding, and calm enough to understand your topic properly."}
            </p>
          </div>
          <ButtonLink href={copy.primaryHref} variant="secondary" className="border-bone text-bone hover:bg-bone hover:text-forest">
            {common.introCall}
          </ButtonLink>
        </Container>
      </section>
    </PageShell>
  );
}
