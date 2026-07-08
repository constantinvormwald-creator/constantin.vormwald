import { registerForEvent } from "@/app/actions";
import type { EventItem } from "@/data/events";
import { formCopy } from "@/content/copy";
import type { Locale } from "@/i18n/routing";
import { getPath } from "@/i18n/routing";

type RegistrationFormProps = {
  event: EventItem;
  locale: Locale;
};

export function RegistrationForm({ event, locale }: RegistrationFormProps) {
  const copy = formCopy[locale];

  return (
    <form action={registerForEvent} className="grid gap-4" id={`registration-${event.id}`}>
      <input type="hidden" name="eventId" value={event.id} />
      <input type="hidden" name="returnTo" value={getPath(locale, "events")} />

      <label className="grid gap-2 text-sm font-medium text-graphite">
        {copy.event}
        <input
          name="eventTitle"
          value={event.title[locale]}
          readOnly
          className="rounded-sm border border-line bg-bone px-3 py-3 text-ink"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-graphite">
        {copy.name}
        <input
          required
          name="name"
          autoComplete="name"
          className="rounded-sm border border-line bg-bone px-3 py-3 text-ink"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-graphite">
        {copy.email}
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className="rounded-sm border border-line bg-bone px-3 py-3 text-ink"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-graphite">
        {copy.message}
        <textarea
          name="message"
          rows={4}
          className="rounded-sm border border-line bg-bone px-3 py-3 text-ink"
        />
      </label>

      <label className="flex gap-3 text-sm leading-6 text-muted">
        <input required type="checkbox" className="mt-1 h-4 w-4 accent-forest" />
        <span>{copy.consent}</span>
      </label>

      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-forest bg-forest px-5 py-2.5 text-sm font-semibold text-bone transition-colors hover:border-dusk hover:bg-dusk"
      >
        {copy.submitRegistration}
      </button>
    </form>
  );
}
