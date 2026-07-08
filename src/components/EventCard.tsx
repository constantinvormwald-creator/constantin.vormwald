import type { EventItem } from "@/data/events";
import { eventTypeLabels } from "@/data/events";
import { commonCopy, pageCopy } from "@/content/copy";
import type { Locale } from "@/i18n/routing";
import { formatDateTimeRange } from "@/lib/format";
import { RegistrationForm } from "@/components/RegistrationForm";

type EventCardProps = {
  event: EventItem;
  locale: Locale;
  showRegistration?: boolean;
};

export function EventCard({
  event,
  locale,
  showRegistration = true
}: EventCardProps) {
  const dateTime = formatDateTimeRange(locale, event.startDate, event.endDate);
  const common = commonCopy[locale];
  const coHostNames = event.coHosts.map((coHost) => coHost.name).join(", ");

  return (
    <article
      id={event.id}
      className="rounded-sm border border-line bg-bone p-5 shadow-[0_10px_30px_rgba(47,52,48,0.06)]"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-moss/30 bg-moss/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
          {eventTypeLabels[event.type][locale]}
        </span>
        <span className="text-sm text-muted">{event.spotsAvailable} {common.spots}</span>
      </div>

      <h3 className="mt-5 font-serif text-2xl leading-tight text-ink">
        {event.title[locale]}
      </h3>
      <p className="mt-3 text-sm leading-6 text-muted">
        {event.shortDescription[locale]}
      </p>

      <dl className="mt-5 grid gap-3 text-sm text-graphite sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-ink">{locale === "de" ? "Datum" : "Date"}</dt>
          <dd>{dateTime.date}</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">{locale === "de" ? "Zeit" : "Time"}</dt>
          <dd>{dateTime.time}</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">{locale === "de" ? "Ort" : "Location"}</dt>
          <dd>{event.location.name}</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Host</dt>
          <dd>
            {event.host.name}
            {coHostNames ? (
              <span className="block text-muted">
                {locale === "de" ? "Co-Host: " : "Co-host: "}
                {coHostNames}
              </span>
            ) : null}
          </dd>
        </div>
      </dl>

      {showRegistration ? (
        <details className="mt-6 rounded-sm border border-line bg-paper p-4">
          <summary className="cursor-pointer text-sm font-semibold text-forest">
            {pageCopy[locale].events.registerTitle}
          </summary>
          <div className="mt-5">
            <RegistrationForm event={event} locale={locale} />
          </div>
        </details>
      ) : null}
    </article>
  );
}
