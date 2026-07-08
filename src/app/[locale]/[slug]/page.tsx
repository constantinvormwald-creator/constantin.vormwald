import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ButtonLink";
import { CalCallout } from "@/components/CalCallout";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { EventCard } from "@/components/EventCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { SectionHeader } from "@/components/SectionHeader";
import { commonCopy, pageCopy, siteConfig } from "@/content/copy";
import { getEventsByType, getPublishedEvents, isEventType, type EventType } from "@/data/events";
import {
  getPageKeyFromSlug,
  getPath,
  getStaticLocalizedSlugParams,
  isLocale,
  type Locale,
  type PageKey
} from "@/i18n/routing";
import { eventJsonLd } from "@/lib/jsonld";
import { createPageMetadata } from "@/lib/seo";

type DynamicPageProps = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
  searchParams?: Promise<{
    type?: string;
    registration?: string;
    contact?: string;
  }>;
};

function resolveRoute(localeValue: string, slug: string): { locale: Locale; pageKey: PageKey } {
  if (!isLocale(localeValue)) {
    notFound();
  }

  const pageKey = getPageKeyFromSlug(localeValue, slug);

  if (!pageKey || pageKey === "admin") {
    notFound();
  }

  return { locale: localeValue, pageKey };
}

export function generateStaticParams() {
  return getStaticLocalizedSlugParams().filter((params) => params.slug !== "admin");
}

export async function generateMetadata({ params }: DynamicPageProps): Promise<Metadata> {
  const { locale: localeValue, slug } = await params;
  const { locale, pageKey } = resolveRoute(localeValue, slug);
  return createPageMetadata(locale, pageKey);
}

export default async function DynamicPage({ params, searchParams }: DynamicPageProps) {
  const { locale: localeValue, slug } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const { locale, pageKey } = resolveRoute(localeValue, slug);
  const selectedType = isEventType(resolvedSearchParams?.type)
    ? resolvedSearchParams.type
    : undefined;

  return (
    <PageShell locale={locale} pageKey={pageKey}>
      {pageKey === "coaching" ? <CoachingPage locale={locale} /> : null}
      {pageKey === "mensCircle" ? <MensCirclePage locale={locale} /> : null}
      {pageKey === "authenticRelating" ? <AuthenticRelatingPage locale={locale} /> : null}
      {pageKey === "events" ? (
        <EventsPage
          locale={locale}
          selectedType={selectedType}
          registrationStatus={resolvedSearchParams?.registration}
        />
      ) : null}
      {pageKey === "about" ? <AboutPage locale={locale} /> : null}
      {pageKey === "contact" ? (
        <ContactPage locale={locale} contactStatus={resolvedSearchParams?.contact} />
      ) : null}
      {pageKey === "imprint" ? <ImprintPage locale={locale} /> : null}
      {pageKey === "privacy" ? <PrivacyPage locale={locale} /> : null}
    </PageShell>
  );
}

function CoachingPage({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale].coaching;

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead}>
        <ButtonLink href={siteConfig.calUrl}>{commonCopy[locale].introCall}</ButtonLink>
      </PageHero>
      <Container as="section" className="grid gap-5 pb-16 md:grid-cols-3">
        {copy.sections.map((section) => (
          <article key={section.title} className="rounded-sm border border-line bg-bone p-5">
            <h2 className="font-serif text-2xl text-ink">{section.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{section.body}</p>
          </article>
        ))}
      </Container>
      <CalCallout locale={locale} text={copy.callout} />
    </>
  );
}

function MensCirclePage({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale].mensCircle;
  const events = getEventsByType("mens-circle");

  return (
    <>
      <JsonLd data={events.map((event) => eventJsonLd(event, locale))} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <Container as="section" className="grid gap-10 pb-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader title={copy.happensTitle} text={copy.happens} />
          <p className="mt-5 rounded-sm border border-line bg-paper p-4 text-sm leading-6 text-muted">
            {commonCopy[locale].coHosted}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {copy.benefits.map((benefit) => (
            <div key={benefit} className="rounded-sm border border-line bg-bone p-4 text-graphite">
              {benefit}
            </div>
          ))}
        </div>
      </Container>
      <EventsBand locale={locale} title={copy.datesTitle} events={events} />
    </>
  );
}

function AuthenticRelatingPage({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale].authenticRelating;
  const events = getEventsByType("authentic-relating");

  return (
    <>
      <JsonLd data={events.map((event) => eventJsonLd(event, locale))} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <Container as="section" className="grid gap-10 pb-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader title={copy.happensTitle} text={copy.happens} />
          <p className="mt-5 rounded-sm border border-line bg-paper p-4 text-sm leading-6 text-muted">
            {commonCopy[locale].coHosted}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {copy.benefits.map((benefit) => (
            <div key={benefit} className="rounded-sm border border-line bg-bone p-4 text-graphite">
              {benefit}
            </div>
          ))}
        </div>
      </Container>
      <EventsBand locale={locale} title={copy.datesTitle} events={events} />
    </>
  );
}

function EventsPage({
  locale,
  selectedType,
  registrationStatus
}: {
  locale: Locale;
  selectedType?: EventType;
  registrationStatus?: string;
}) {
  const copy = pageCopy[locale].events;
  const events = getPublishedEvents(selectedType);
  const filters: { label: string; type?: EventType }[] = [
    { label: copy.filterAll },
    { label: copy.filterMens, type: "mens-circle" },
    { label: copy.filterAr, type: "authentic-relating" },
    { label: copy.filterWorkshop, type: "workshop" }
  ];

  return (
    <>
      <JsonLd data={events.map((event) => eventJsonLd(event, locale))} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <Container as="section" className="pb-16">
        {registrationStatus === "received" ? (
          <div className="mb-6 rounded-sm border border-forest bg-moss/10 p-4 text-sm font-medium text-forest">
            {commonCopy[locale].registrationReceived}
          </div>
        ) : null}
        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = filter.type === selectedType || (!filter.type && !selectedType);
            const href = filter.type
              ? `${getPath(locale, "events")}?type=${filter.type}`
              : getPath(locale, "events");

            return (
              <Link
                key={filter.label}
                href={href}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "border-forest bg-forest text-bone"
                    : "border-line bg-bone text-graphite hover:border-moss"
                }`}
              >
                {filter.label}
              </Link>
            );
          })}
        </div>
        {events.length ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {events.map((event) => (
              <EventCard key={event.id} event={event} locale={locale} />
            ))}
          </div>
        ) : (
          <p className="rounded-sm border border-line bg-bone p-5 text-muted">
            {copy.noEvents}
          </p>
        )}
      </Container>
    </>
  );
}

function EventsBand({
  locale,
  title,
  events
}: {
  locale: Locale;
  title: string;
  events: ReturnType<typeof getEventsByType>;
}) {
  return (
    <section className="bg-paper py-16">
      <Container>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader title={title} />
          <ButtonLink href={getPath(locale, "events")} variant="secondary">
            {commonCopy[locale].viewEvents}
          </ButtonLink>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {events.map((event) => (
            <EventCard key={event.id} event={event} locale={locale} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function AboutPage({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale].about;

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <Container as="section" className="grid gap-10 pb-16 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <PortraitPlaceholder locale={locale} />
        <div className="grid gap-8">
          <section>
            <SectionHeader title={copy.philosophyTitle} text={copy.philosophy} />
          </section>
          <section>
            <h2 className="font-serif text-3xl text-ink">
              {locale === "de" ? "Werte" : "Values"}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {copy.values.map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-line bg-bone px-4 py-2 text-sm font-semibold text-graphite"
                >
                  {value}
                </span>
              ))}
            </div>
          </section>
          <p className="rounded-sm border border-line bg-paper p-5 text-sm leading-6 text-muted">
            {copy.storyPlaceholder}
          </p>
        </div>
      </Container>
    </>
  );
}

function ContactPage({
  locale,
  contactStatus
}: {
  locale: Locale;
  contactStatus?: string;
}) {
  const copy = pageCopy[locale].contact;

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
      <Container as="section" className="grid gap-10 pb-16 lg:grid-cols-[1fr_1fr]">
        <div className="grid gap-5">
          <section className="rounded-sm border border-line bg-paper p-5">
            <h2 className="font-serif text-2xl text-ink">{copy.emailLabel}</h2>
            <p className="mt-3 text-muted">{siteConfig.email}</p>
          </section>
          <section className="rounded-sm border border-line bg-paper p-5">
            <h2 className="font-serif text-2xl text-ink">{copy.locationLabel}</h2>
            <p className="mt-3 text-muted">{copy.location}</p>
          </section>
          <section className="rounded-sm border border-line bg-paper p-5">
            <h2 className="font-serif text-2xl text-ink">
              {locale === "de" ? "Adresse für Rechtliches" : "Address for legal pages"}
            </h2>
            <address className="mt-3 not-italic leading-7 text-muted">
              {siteConfig.legalAddress.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </section>
        </div>
        <div>
          {contactStatus === "received" ? (
            <div className="mb-5 rounded-sm border border-forest bg-moss/10 p-4 text-sm font-medium text-forest">
              {commonCopy[locale].contactReceived}
            </div>
          ) : null}
          <h2 className="mb-4 font-serif text-3xl text-ink">{copy.formTitle}</h2>
          <ContactForm locale={locale} />
        </div>
      </Container>
    </>
  );
}

function ImprintPage({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale].imprint;

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={commonCopy[locale].placeholderNotice} />
      <Container as="section" className="pb-16">
        <div className="max-w-3xl rounded-sm border border-line bg-bone p-6 text-sm leading-7 text-muted">
          <p>{copy.body}</p>
          <h2 className="mt-8 font-serif text-2xl text-ink">{copy.responsible}</h2>
          <p className="mt-3 text-graphite">{siteConfig.name}</p>
          <address className="mt-3 not-italic">
            {siteConfig.legalAddress.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-3">{siteConfig.email}</p>
        </div>
      </Container>
    </>
  );
}

function PrivacyPage({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale].privacy;

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lead={commonCopy[locale].placeholderNotice} />
      <Container as="section" className="pb-16">
        <div className="max-w-3xl rounded-sm border border-line bg-bone p-6 text-sm leading-7 text-muted">
          <p>{copy.body}</p>
          <ul className="mt-6 grid gap-3">
            {copy.bullets.map((item) => (
              <li key={item} className="border-l-2 border-clay pl-4">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </>
  );
}
