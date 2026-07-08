import { sendContact } from "@/app/actions";
import { formCopy } from "@/content/copy";
import type { Locale } from "@/i18n/routing";
import { getPath } from "@/i18n/routing";

type ContactFormProps = {
  locale: Locale;
};

export function ContactForm({ locale }: ContactFormProps) {
  const copy = formCopy[locale];

  return (
    <form
      action={sendContact}
      id="contact-form"
      className="grid gap-4 rounded-sm border border-line bg-bone p-5 shadow-soft"
    >
      <input type="hidden" name="returnTo" value={getPath(locale, "contact")} />
      <label className="grid gap-2 text-sm font-medium text-graphite">
        {copy.name}
        <input
          required
          name="name"
          autoComplete="name"
          className="rounded-sm border border-line bg-paper px-3 py-3 text-ink"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-graphite">
        {copy.email}
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className="rounded-sm border border-line bg-paper px-3 py-3 text-ink"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-graphite">
        {copy.contactMessage}
        <textarea
          required
          name="message"
          rows={6}
          className="rounded-sm border border-line bg-paper px-3 py-3 text-ink"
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
        {copy.submitContact}
      </button>
    </form>
  );
}
