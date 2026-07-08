import { ButtonLink } from "@/components/ButtonLink";
import { commonCopy, siteConfig } from "@/content/copy";
import type { Locale } from "@/i18n/routing";

type CalCalloutProps = {
  locale: Locale;
  text: string;
};

export function CalCallout({ locale, text }: CalCalloutProps) {
  return (
    <section className="border-y border-line bg-paper">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
            Cal.com
          </p>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-graphite">{text}</p>
          <p className="mt-3 text-sm text-muted">
            {locale === "de"
              ? "Platzhalter-Link: später durch den echten Cal.com Kalender ersetzen."
              : "Placeholder link: replace with the real Cal.com calendar before launch."}
          </p>
        </div>
        <ButtonLink href={siteConfig.calUrl} variant="primary">
          {commonCopy[locale].introCall}
        </ButtonLink>
      </div>
    </section>
  );
}
