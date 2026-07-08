import type { Locale } from "@/i18n/routing";

export function formatDateTimeRange(
  locale: Locale,
  startDate: string,
  endDate: string
) {
  const dateLocale = locale === "de" ? "de-DE" : "en-GB";
  const start = new Date(startDate);
  const end = new Date(endDate);

  const date = new Intl.DateTimeFormat(dateLocale, {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Berlin"
  }).format(start);

  const startTime = new Intl.DateTimeFormat(dateLocale, {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Berlin"
  }).format(start);

  const endTime = new Intl.DateTimeFormat(dateLocale, {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Berlin"
  }).format(end);

  return {
    date,
    time: `${startTime} - ${endTime}`
  };
}
