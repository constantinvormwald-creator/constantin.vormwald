import type { Locale } from "@/i18n/routing";

export type EventType = "mens-circle" | "authentic-relating" | "workshop";

export type EventHost = {
  id: string;
  name: string;
  role: "host" | "cohost";
};

export type EventItem = {
  id: string;
  type: EventType;
  published: boolean;
  startDate: string;
  endDate: string;
  location: {
    name: string;
    streetAddress?: string;
    addressLocality: string;
    postalCode?: string;
    addressCountry: string;
  };
  host: EventHost;
  coHosts: EventHost[];
  spotsTotal: number;
  spotsAvailable: number;
  title: Record<Locale, string>;
  shortDescription: Record<Locale, string>;
};

export const eventTypeLabels: Record<EventType, Record<Locale, string>> = {
  "mens-circle": {
    de: "Männerkreis",
    en: "Men's Circle"
  },
  "authentic-relating": {
    de: "Authentic Relating",
    en: "Authentic Relating"
  },
  workshop: {
    de: "Workshop",
    en: "Workshop"
  }
};

export const events: EventItem[] = [
  {
    id: "maennerkreis-august-2026",
    type: "mens-circle",
    published: true,
    startDate: "2026-08-13T19:00:00+02:00",
    endDate: "2026-08-13T21:30:00+02:00",
    location: {
      name: "München, Ort nach Anmeldung",
      addressLocality: "München",
      addressCountry: "DE"
    },
    host: { id: "konstantin", name: "Konstantin Vornwald", role: "host" },
    coHosts: [{ id: "cohost-moritz", name: "Co-Host Platzhalter", role: "cohost" }],
    spotsTotal: 14,
    spotsAvailable: 6,
    title: {
      de: "Männerkreis München - August",
      en: "Men's Circle Munich - August"
    },
    shortDescription: {
      de:
        "Ein Abend für ehrlichen Austausch, Präsenz und Reflexion unter Männern.",
      en:
        "An evening for honest exchange, presence, and reflection among men."
    }
  },
  {
    id: "authentic-relating-august-2026",
    type: "authentic-relating",
    published: true,
    startDate: "2026-08-27T18:30:00+02:00",
    endDate: "2026-08-27T21:30:00+02:00",
    location: {
      name: "München, Ort nach Anmeldung",
      addressLocality: "München",
      addressCountry: "DE"
    },
    host: { id: "konstantin", name: "Konstantin Vornwald", role: "host" },
    coHosts: [{ id: "cohost-lena", name: "Co-Host Platzhalter", role: "cohost" }],
    spotsTotal: 22,
    spotsAvailable: 9,
    title: {
      de: "Authentic Relating Abend",
      en: "Authentic Relating Evening"
    },
    shortDescription: {
      de:
        "Geführte Übungen für Kontakt, Wahrnehmung und ehrliche Kommunikation.",
      en:
        "Guided exercises for contact, awareness, and honest communication."
    }
  },
  {
    id: "praesenz-workshop-september-2026",
    type: "workshop",
    published: true,
    startDate: "2026-09-05T10:00:00+02:00",
    endDate: "2026-09-05T16:30:00+02:00",
    location: {
      name: "München, Seminarraum nach Anmeldung",
      addressLocality: "München",
      addressCountry: "DE"
    },
    host: { id: "konstantin", name: "Konstantin Vornwald", role: "host" },
    coHosts: [],
    spotsTotal: 16,
    spotsAvailable: 11,
    title: {
      de: "Präsenz und Selbstführung",
      en: "Presence and Self-Leadership"
    },
    shortDescription: {
      de:
        "Ein Tagesworkshop für Klarheit, Körperwahrnehmung und verantwortliches Handeln.",
      en:
        "A day workshop for clarity, body awareness, and responsible action."
    }
  },
  {
    id: "maennerkreis-september-2026",
    type: "mens-circle",
    published: true,
    startDate: "2026-09-17T19:00:00+02:00",
    endDate: "2026-09-17T21:30:00+02:00",
    location: {
      name: "München, Ort nach Anmeldung",
      addressLocality: "München",
      addressCountry: "DE"
    },
    host: { id: "konstantin", name: "Konstantin Vornwald", role: "host" },
    coHosts: [{ id: "cohost-moritz", name: "Co-Host Platzhalter", role: "cohost" }],
    spotsTotal: 14,
    spotsAvailable: 12,
    title: {
      de: "Männerkreis München - September",
      en: "Men's Circle Munich - September"
    },
    shortDescription: {
      de:
        "Ein regelmäßiger Kreis für ehrliches Sprechen, Zuhören und Erdung.",
      en:
        "A regular circle for honest speaking, listening, and grounding."
    }
  },
  {
    id: "authentic-relating-oktober-2026",
    type: "authentic-relating",
    published: false,
    startDate: "2026-10-08T18:30:00+02:00",
    endDate: "2026-10-08T21:30:00+02:00",
    location: {
      name: "München, Ort nach Anmeldung",
      addressLocality: "München",
      addressCountry: "DE"
    },
    host: { id: "konstantin", name: "Konstantin Vornwald", role: "host" },
    coHosts: [{ id: "cohost-lena", name: "Co-Host Platzhalter", role: "cohost" }],
    spotsTotal: 22,
    spotsAvailable: 22,
    title: {
      de: "Authentic Relating Abend - Oktober",
      en: "Authentic Relating Evening - October"
    },
    shortDescription: {
      de: "Entwurf: Termin ist vorbereitet, aber noch nicht veröffentlicht.",
      en: "Draft: this date is prepared but not published yet."
    }
  }
];

export function getPublishedEvents(type?: EventType) {
  return events
    .filter((event) => event.published)
    .filter((event) => (type ? event.type === type : true))
    .sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
}

export function getUpcomingEvents(limit?: number) {
  const upcoming = getPublishedEvents().filter(
    (event) => new Date(event.startDate).getTime() >= Date.now()
  );

  return typeof limit === "number" ? upcoming.slice(0, limit) : upcoming;
}

export function getEventsByType(type: EventType, limit?: number) {
  const filtered = getPublishedEvents(type);
  return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
}

export function isEventType(value: string | undefined): value is EventType {
  return value === "mens-circle" || value === "authentic-relating" || value === "workshop";
}
