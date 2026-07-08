import type { Locale, PageKey } from "@/i18n/routing";
import { getPath } from "@/i18n/routing";

type NavItem = {
  key: PageKey;
  label: string;
};

export const siteConfig = {
  name: "Konstantin Vornwald",
  domain: "https://konstantinvornwald.de",
  email: "hallo@konstantinvornwald.de",
  city: "Munich",
  legalAddress: ["Palmstraße 16", "80469 München", "Germany"],
  calUrl: "https://cal.com/konstantin-vornwald/intro-call"
};

export const navItems: Record<Locale, NavItem[]> = {
  de: [
    { key: "coaching", label: "Coaching" },
    { key: "mensCircle", label: "Männerkreis" },
    { key: "authenticRelating", label: "Authentic Relating" },
    { key: "events", label: "Events" },
    { key: "about", label: "Über mich" },
    { key: "contact", label: "Kontakt" }
  ],
  en: [
    { key: "coaching", label: "Coaching" },
    { key: "mensCircle", label: "Men's Circle" },
    { key: "authenticRelating", label: "Authentic Relating" },
    { key: "events", label: "Events" },
    { key: "about", label: "About" },
    { key: "contact", label: "Contact" }
  ]
};

export const commonCopy = {
  de: {
    skip: "Zum Inhalt springen",
    introCall: "Kostenloses Erstgespräch",
    viewEvents: "Kommende Events",
    register: "Anmelden",
    readMore: "Mehr erfahren",
    spots: "freie Plätze",
    full: "ausgebucht",
    coHosted: "Dieses Format kann gemeinsam mit weiteren Facilitator:innen gehalten werden.",
    registrationReceived:
      "Danke. Deine Anmeldung ist eingegangen. Konstantin meldet sich mit den nächsten Schritten.",
    contactReceived:
      "Danke für deine Nachricht. Konstantin meldet sich zeitnah bei dir.",
    placeholderNotice:
      "Platzhaltertext - bitte vor Veröffentlichung fachlich und rechtlich prüfen."
  },
  en: {
    skip: "Skip to content",
    introCall: "Free intro call",
    viewEvents: "Upcoming events",
    register: "Register",
    readMore: "Learn more",
    spots: "spots available",
    full: "fully booked",
    coHosted: "This format may be co-hosted with additional facilitators.",
    registrationReceived:
      "Thank you. Your registration was received. Konstantin will follow up with next steps.",
    contactReceived:
      "Thank you for your message. Konstantin will get back to you soon.",
    placeholderNotice:
      "Placeholder text - please review professionally and legally before publishing."
  }
} satisfies Record<Locale, Record<string, string>>;

export const metadataCopy = {
  de: {
    home: {
      title: "Konstantin Vornwald | Systemisches Coaching & Verbindung in München",
      description:
        "Systemisches Coaching, Männerkreis und Authentic Relating in München. Klarheit, Präsenz, ehrlicher Kontakt und persönliche Entwicklung."
    },
    coaching: {
      title: "Systemisches Coaching München | Konstantin Vornwald",
      description:
        "Systemisches Coaching in München für Klarheit, Selbstführung, Beziehungen, Übergänge und emotionale Muster."
    },
    mensCircle: {
      title: "Männerkreis München | Konstantin Vornwald",
      description:
        "Männerkreis in München für ehrlichen Austausch, emotionale Präsenz, Reflexion und Verbindung ohne Performance."
    },
    authenticRelating: {
      title: "Authentic Relating München | Konstantin Vornwald",
      description:
        "Authentic Relating in München für ehrliche Kommunikation, Präsenz mit anderen und relationales Bewusstsein."
    },
    events: {
      title: "Events München | Männerkreis & Authentic Relating",
      description:
        "Kommende Veranstaltungen mit Konstantin Vornwald in München: Männerkreis, Authentic Relating und Workshops."
    },
    about: {
      title: "Über Konstantin Vornwald | Systemischer Coach in München",
      description:
        "Persönliche Geschichte, Coaching-Philosophie und Werte von Konstantin Vornwald."
    },
    contact: {
      title: "Kontakt | Konstantin Vornwald",
      description:
        "Kontakt zu Konstantin Vornwald in München für Coaching, Männerkreis, Authentic Relating und Events."
    },
    imprint: {
      title: "Impressum | Konstantin Vornwald",
      description: "Impressum von Konstantin Vornwald."
    },
    privacy: {
      title: "Datenschutz | Konstantin Vornwald",
      description: "Datenschutzhinweise von Konstantin Vornwald."
    },
    admin: {
      title: "Admin | Konstantin Vornwald",
      description: "Geschützter Verwaltungsbereich für Events."
    }
  },
  en: {
    home: {
      title: "Konstantin Vornwald | Systemic Coaching & Connection in Munich",
      description:
        "Systemic coaching, men's circles, and Authentic Relating in Munich. Clarity, presence, honest contact, and personal development."
    },
    coaching: {
      title: "Systemic Coaching Munich | Konstantin Vornwald",
      description:
        "Systemic coaching in Munich for clarity, self-leadership, relationships, transitions, and emotional patterns."
    },
    mensCircle: {
      title: "Men's Circle Munich | Konstantin Vornwald",
      description:
        "A men's circle in Munich for honest exchange, emotional presence, reflection, and connection without performance."
    },
    authenticRelating: {
      title: "Authentic Relating Munich | Konstantin Vornwald",
      description:
        "Authentic Relating in Munich for honest communication, presence with others, and relational awareness."
    },
    events: {
      title: "Events Munich | Men's Circle & Authentic Relating",
      description:
        "Upcoming events with Konstantin Vornwald in Munich: men's circles, Authentic Relating, and workshops."
    },
    about: {
      title: "About Konstantin Vornwald | Systemic Coach in Munich",
      description:
        "Personal story, coaching philosophy, and values of Konstantin Vornwald."
    },
    contact: {
      title: "Contact | Konstantin Vornwald",
      description:
        "Contact Konstantin Vornwald in Munich for coaching, men's circles, Authentic Relating, and events."
    },
    imprint: {
      title: "Imprint | Konstantin Vornwald",
      description: "Legal notice for Konstantin Vornwald."
    },
    privacy: {
      title: "Privacy Policy | Konstantin Vornwald",
      description: "Privacy information for Konstantin Vornwald."
    },
    admin: {
      title: "Admin | Konstantin Vornwald",
      description: "Protected event management area."
    }
  }
} satisfies Record<Locale, Record<PageKey, { title: string; description: string }>>;

export const homeCopy = {
  de: {
    eyebrow: "Systemisches Coaching · Männerkreis · Authentic Relating",
    title: "Konstantin Vornwald",
    statement: "Systemisches Coaching, Präsenzarbeit und ehrlicher Kontakt in München.",
    lead:
      "Konstantin Vornwald begleitet Menschen, die tiefer hinsehen möchten: in sich selbst, in Beziehungen und in die Art, wie sie Verantwortung übernehmen.",
    introTitle: "Ein ruhiger Raum für echte Fragen.",
    intro:
      "Die Arbeit verbindet systemisches Denken, Körperwahrnehmung und achtsame Begegnung. Sie ist klar, warm und bodenständig: für Menschen, die nicht mehr über sich hinweggehen wollen.",
    offeringsTitle: "Drei Zugänge zu mehr Verbindung",
    eventsTitle: "Kommende Veranstaltungen",
    testimonial:
      "Hier steht später eine echte Stimme aus Coaching oder Gruppenerfahrung. Kurz, konkret und ohne große Versprechen.",
    testimonialByline: "Testimonial Platzhalter",
    seoLine:
      "Systemisches Coaching München, Männerkreis München, Authentic Relating München und Präsenzarbeit für persönliche Entwicklung.",
    primaryHref: getPath("de", "contact"),
    secondaryHref: getPath("de", "events")
  },
  en: {
    eyebrow: "Systemic coaching · Men's circles · Authentic Relating",
    title: "Konstantin Vornwald",
    statement: "Systemic coaching, presence work, and honest contact in Munich.",
    lead:
      "Konstantin Vornwald supports people who want to look more deeply: at themselves, their relationships, and the way they take responsibility.",
    introTitle: "A grounded space for real questions.",
    intro:
      "The work combines systemic thinking, body awareness, and mindful encounter. It is clear, warm, and down-to-earth: for people who no longer want to move past themselves.",
    offeringsTitle: "Three ways into deeper connection",
    eventsTitle: "Upcoming events",
    testimonial:
      "A real voice from coaching or group work can appear here later. Short, specific, and without inflated promises.",
    testimonialByline: "Testimonial placeholder",
    seoLine:
      "Systemic coaching Munich, men's circle Munich, Authentic Relating Munich, and presence work for personal development.",
    primaryHref: getPath("en", "contact"),
    secondaryHref: getPath("en", "events")
  }
} satisfies Record<Locale, Record<string, string>>;

export const offeringCards = {
  de: [
    {
      key: "coaching" as const,
      title: "Systemisches Coaching",
      text:
        "Ein 1:1-Raum für Klarheit, Selbstführung und neue Perspektiven auf wiederkehrende Muster.",
      accent: "Klarheit"
    },
    {
      key: "mensCircle" as const,
      title: "Männerkreis München",
      text:
        "Ein regelmäßiger Kreis für ehrlichen Austausch, emotionale Präsenz und Verbindung ohne Rolle.",
      accent: "Brüderlichkeit ohne Performance"
    },
    {
      key: "authenticRelating" as const,
      title: "Authentic Relating München",
      text:
        "Übungsräume für Kontakt, ehrliche Kommunikation und bewusstes Wahrnehmen in Beziehung.",
      accent: "Ehrlicher Kontakt"
    }
  ],
  en: [
    {
      key: "coaching" as const,
      title: "Systemic Coaching",
      text:
        "A 1:1 space for clarity, self-leadership, and new perspectives on recurring patterns.",
      accent: "Clarity"
    },
    {
      key: "mensCircle" as const,
      title: "Men's Circle Munich",
      text:
        "A regular circle for honest exchange, emotional presence, and connection without roles.",
      accent: "Brotherhood without performance"
    },
    {
      key: "authenticRelating" as const,
      title: "Authentic Relating Munich",
      text:
        "Practice spaces for contact, honest communication, and conscious relational awareness.",
      accent: "Honest contact"
    }
  ]
};

export const pageCopy = {
  de: {
    coaching: {
      eyebrow: "Systemisches Coaching München",
      title: "Ein klarer Raum für das, was gerade wirklich dran ist.",
      lead:
        "Systemisches Coaching hilft, Zusammenhänge sichtbar zu machen: zwischen inneren Anteilen, Beziehungen, Entscheidungen und den Mustern, die im Alltag immer wieder auftauchen.",
      sections: [
        {
          title: "Für wen",
          body:
            "Für Menschen, die an einem Punkt stehen, an dem Nachdenken allein nicht weiterführt. Vielleicht geht es um eine Entscheidung, eine Beziehung, einen beruflichen Übergang oder um die Frage, wie du präsenter und verantwortlicher mit dir selbst umgehen kannst."
        },
        {
          title: "Typische Themen",
          body:
            "Klarheit, Beziehungen, Lebensübergänge, Selbstführung, emotionale Muster, Präsenz und die Fähigkeit, auch in Spannung mit sich in Kontakt zu bleiben."
        },
        {
          title: "Der Prozess",
          body:
            "Wir klären zuerst dein Anliegen und den Rahmen. Danach arbeiten wir mit Gespräch, systemischen Fragen, Perspektivwechseln und achtsamer Wahrnehmung. Eine Sitzung soll nicht beeindrucken, sondern etwas ordnen, das vorher diffus war."
        }
      ],
      callout:
        "Das kostenlose Erstgespräch dauert 15-20 Minuten. Es dient dazu, dein Anliegen zu verstehen und gemeinsam zu prüfen, ob die Zusammenarbeit passt."
    },
    mensCircle: {
      eyebrow: "Männerkreis München",
      title: "Ein Kreis für Männer, die ehrlicher in Kontakt kommen möchten.",
      lead:
        "Der Männerkreis ist ein geerdeter Raum für Austausch, Reflexion und emotionale Präsenz. Es geht nicht um Selbstdarstellung, sondern um das, was unter der Oberfläche wirklich bewegt.",
      happensTitle: "Was in einer Session passiert",
      happens:
        "Wir beginnen mit Ankommen und einer klaren Rahmung. Danach gibt es Check-ins, angeleitete Reflexion, ehrliches Spiegeln, Stille und Austausch in der Gruppe. Jede Person entscheidet selbst, wie viel sie teilt.",
      benefits: [
        "ehrlicher Austausch",
        "emotionale Präsenz",
        "Brüderlichkeit ohne Performance",
        "Reflexion",
        "Erdung"
      ],
      datesTitle: "Kommende Termine"
    },
    authenticRelating: {
      eyebrow: "Authentic Relating München",
      title: "Übungsräume für echten Kontakt, ohne etwas darstellen zu müssen.",
      lead:
        "Authentic Relating ist eine Praxis für ehrliche Begegnung. Durch einfache, gut gehaltene Übungen wird sichtbar, wie wir Kontakt herstellen, vermeiden, vertiefen oder abbrechen.",
      happensTitle: "Typische Übungen",
      happens:
        "Du kannst mit angeleiteten Dyaden, achtsamem Zuhören, Wahrnehmungsübungen, ehrlichen Fragen und kurzen Gruppenformaten rechnen. Die Übungen sind klar gerahmt und freiwillig.",
      benefits: [
        "tiefere Verbindung",
        "ehrliche Kommunikation",
        "Präsenz mit anderen",
        "relationales Bewusstsein"
      ],
      datesTitle: "Kommende Termine"
    },
    about: {
      eyebrow: "Über Konstantin",
      title: "Präsenz, Tiefe und Verantwortung - ohne Pathos.",
      lead:
        "Dieser Abschnitt ist als persönliche Geschichte angelegt: warum Konstantin mit Coaching, Männerkreisen und Authentic Relating arbeitet, welche Erfahrungen ihn geprägt haben und was Menschen in der Zusammenarbeit mit ihm erwarten können.",
      philosophyTitle: "Coaching-Philosophie",
      philosophy:
        "Gute Begleitung schafft keinen Druck, anders sein zu müssen. Sie macht Raum für präzises Hinsehen, für die Würde der eigenen Geschichte und für konkrete nächste Schritte. Konstantin arbeitet ruhig, direkt und mit Respekt vor dem Tempo der Person.",
      values: ["Präsenz", "Ehrlichkeit", "Tiefe", "Verbindung", "Verantwortung"],
      storyPlaceholder:
        "Persönliche Story Platzhalter: Ausbildung, Erfahrung, Wendepunkte, persönliche Motivation und Bezug zu München."
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Lass uns prüfen, was gerade gebraucht wird.",
      lead:
        "Für Coaching, Männerkreis, Authentic Relating oder eine gemeinsame Veranstaltung kannst du Konstantin direkt schreiben.",
      formTitle: "Nachricht senden",
      emailLabel: "E-Mail",
      locationLabel: "Ort",
      location: "München"
    },
    imprint: {
      eyebrow: "Rechtliches",
      title: "Impressum",
      body:
        "Angaben gemäß § 5 TMG. Dieser Text ist ein Platzhalter und keine Rechtsberatung. Vor Veröffentlichung sollte das Impressum durch eine qualifizierte Stelle geprüft und ergänzt werden.",
      responsible: "Verantwortlich für den Inhalt"
    },
    privacy: {
      eyebrow: "Rechtliches",
      title: "Datenschutz",
      body:
        "Diese Datenschutzerklärung ist ein Platzhalter und keine Rechtsberatung. Sie sollte vor Veröffentlichung an die tatsächlichen Tools, Hosting-Anbieter, Formulare, Buchungsdienste und Analyse-Einstellungen angepasst werden.",
      bullets: [
        "Kontakt- und Anmeldedaten werden nur zur Bearbeitung der jeweiligen Anfrage genutzt.",
        "Für Buchungen kann Cal.com eingesetzt werden; dort gelten die jeweiligen Datenschutzhinweise.",
        "Für Event-Anmeldungen kann später Pretix oder eine interne Datenbank genutzt werden.",
        "Es werden nur die Daten erhoben, die für Kontakt, Anmeldung oder gesetzliche Pflichten nötig sind."
      ]
    },
    events: {
      eyebrow: "Events München",
      title: "Räume für Austausch, Präsenz und Verbindung.",
      lead:
        "Hier findest du kommende Termine für Männerkreis, Authentic Relating und Workshops in München.",
      filterAll: "Alle",
      filterMens: "Männerkreis",
      filterAr: "Authentic Relating",
      filterWorkshop: "Workshop",
      registerTitle: "Direkt anmelden",
      noEvents: "Für diesen Filter sind aktuell keine Termine veröffentlicht."
    },
    admin: {
      eyebrow: "Admin",
      title: "Event-Verwaltung",
      lead:
        "Mock-Oberfläche für Konstantin und ausgewählte Co-Hosts. Authentifizierung, Datenbank und E-Mail-Versand sind als klare Integrationspunkte vorbereitet.",
      protectedNotice:
        "TODO: Vor Launch mit echter Auth absichern, z. B. NextAuth/Auth.js, Clerk oder Supabase Auth.",
      permissionNotice:
        "Co-Hosts können in der Zielarchitektur nur Events bearbeiten, denen sie zugeordnet sind."
    }
  },
  en: {
    coaching: {
      eyebrow: "Systemic Coaching Munich",
      title: "A clear space for what is actually asking for attention.",
      lead:
        "Systemic coaching helps make connections visible: between inner parts, relationships, decisions, and the patterns that keep appearing in everyday life.",
      sections: [
        {
          title: "Who it is for",
          body:
            "For people who have reached a point where thinking alone is no longer enough. It may be about a decision, a relationship, a professional transition, or the question of how to meet yourself with more presence and responsibility."
        },
        {
          title: "Typical topics",
          body:
            "Clarity, relationships, life transitions, self-leadership, emotional patterns, presence, and the capacity to stay in contact with yourself even when things feel tense."
        },
        {
          title: "The process",
          body:
            "We first clarify your topic and the frame. Then we work through conversation, systemic questions, perspective shifts, and mindful awareness. A session is not meant to impress; it is meant to bring order to something that felt diffuse."
        }
      ],
      callout:
        "The free intro call takes 15-20 minutes. It is there to understand your topic and sense together whether working together fits."
    },
    mensCircle: {
      eyebrow: "Men's Circle Munich",
      title: "A circle for men who want more honest contact.",
      lead:
        "The men's circle is a grounded space for exchange, reflection, and emotional presence. It is not about performance; it is about what is actually moving beneath the surface.",
      happensTitle: "What happens in a session",
      happens:
        "We begin by arriving and setting a clear frame. Then there are check-ins, guided reflection, honest mirroring, silence, and group exchange. Each person decides how much they share.",
      benefits: [
        "honest exchange",
        "emotional presence",
        "brotherhood without performance",
        "reflection",
        "grounding"
      ],
      datesTitle: "Upcoming dates"
    },
    authenticRelating: {
      eyebrow: "Authentic Relating Munich",
      title: "Practice spaces for real contact, without having to perform.",
      lead:
        "Authentic Relating is a practice of honest encounter. Through simple, well-held exercises, we notice how we create, avoid, deepen, or interrupt contact.",
      happensTitle: "Typical exercises",
      happens:
        "You can expect guided dyads, mindful listening, awareness exercises, honest questions, and short group formats. Exercises are clearly framed and voluntary.",
      benefits: [
        "deeper connection",
        "honest communication",
        "presence with others",
        "relational awareness"
      ],
      datesTitle: "Upcoming dates"
    },
    about: {
      eyebrow: "About Konstantin",
      title: "Presence, depth, and responsibility - without pathos.",
      lead:
        "This section is intended for Konstantin's personal story: why he works with coaching, men's circles, and Authentic Relating, which experiences shaped him, and what people can expect when working with him.",
      philosophyTitle: "Coaching philosophy",
      philosophy:
        "Good support does not create pressure to become someone else. It makes room for precise attention, the dignity of one's own story, and concrete next steps. Konstantin works calmly, directly, and with respect for each person's pace.",
      values: ["Presence", "Honesty", "Depth", "Connection", "Responsibility"],
      storyPlaceholder:
        "Personal story placeholder: training, experience, turning points, personal motivation, and connection to Munich."
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's sense what is needed now.",
      lead:
        "For coaching, men's circles, Authentic Relating, or a shared event, you can write to Konstantin directly.",
      formTitle: "Send a message",
      emailLabel: "Email",
      locationLabel: "Location",
      location: "Munich"
    },
    imprint: {
      eyebrow: "Legal",
      title: "Imprint",
      body:
        "Information according to German legal notice requirements. This text is a placeholder and not legal advice. It should be reviewed and completed by a qualified professional before publication.",
      responsible: "Responsible for content"
    },
    privacy: {
      eyebrow: "Legal",
      title: "Privacy Policy",
      body:
        "This privacy policy is a placeholder and not legal advice. It should be adapted before publication to the actual tools, hosting provider, forms, booking services, and analytics settings.",
      bullets: [
        "Contact and registration data is used only to process the relevant request.",
        "Cal.com may be used for bookings; its own privacy information applies.",
        "Pretix or an internal database may later be used for event registration.",
        "Only data needed for contact, registration, or legal obligations is collected."
      ]
    },
    events: {
      eyebrow: "Events Munich",
      title: "Spaces for exchange, presence, and connection.",
      lead:
        "Here you will find upcoming dates for men's circles, Authentic Relating, and workshops in Munich.",
      filterAll: "All",
      filterMens: "Men's Circle",
      filterAr: "Authentic Relating",
      filterWorkshop: "Workshop",
      registerTitle: "Register directly",
      noEvents: "There are currently no published dates for this filter."
    },
    admin: {
      eyebrow: "Admin",
      title: "Event management",
      lead:
        "Mock interface for Konstantin and selected co-hosts. Authentication, database, and email delivery are prepared as clear integration points.",
      protectedNotice:
        "TODO: Protect before launch with real auth, e.g. NextAuth/Auth.js, Clerk, or Supabase Auth.",
      permissionNotice:
        "In the target architecture, co-hosts can only edit events assigned to them."
    }
  }
} as const;

export const formCopy = {
  de: {
    name: "Name",
    email: "E-Mail",
    event: "Event",
    message: "Nachricht (optional)",
    contactMessage: "Worum geht es?",
    submitRegistration: "Anmeldung senden",
    submitContact: "Nachricht senden",
    consent:
      "Ich bin einverstanden, dass meine Angaben zur Bearbeitung dieser Anfrage genutzt werden."
  },
  en: {
    name: "Name",
    email: "Email",
    event: "Event",
    message: "Message (optional)",
    contactMessage: "What is this about?",
    submitRegistration: "Send registration",
    submitContact: "Send message",
    consent:
      "I agree that my details may be used to process this request."
  }
} satisfies Record<Locale, Record<string, string>>;
