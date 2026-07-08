import type { EventItem } from "@/data/events";
import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/content/copy";

export function eventJsonLd(event: EventItem, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title[locale],
    description: event.shortDescription[locale],
    startDate: event.startDate,
    endDate: event.endDate,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event.location.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.location.streetAddress,
        addressLocality: event.location.addressLocality,
        postalCode: event.location.postalCode,
        addressCountry: event.location.addressCountry
      }
    },
    organizer: {
      "@type": "Person",
      name: "Konstantin Vornwald",
      url: siteConfig.domain
    },
    offers: {
      "@type": "Offer",
      availability:
        event.spotsAvailable > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
      url: siteConfig.domain
    }
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Konstantin Vornwald",
    jobTitle: "Systemic Coach",
    address: {
      "@type": "PostalAddress",
      addressLocality: "München",
      addressCountry: "DE"
    },
    url: siteConfig.domain,
    knowsAbout: [
      "Systemisches Coaching München",
      "Coaching München",
      "Männerkreis München",
      "Authentic Relating München",
      "Persönlichkeitsentwicklung München",
      "Präsenzarbeit München"
    ]
  };
}
