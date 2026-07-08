export type DbUserRole = "admin" | "host" | "cohost";

export type DbUser = {
  id: string;
  email: string;
  name: string;
  role: DbUserRole;
};

export type DbEvent = {
  id: string;
  type: "mens-circle" | "authentic-relating" | "workshop";
  hostId: string;
  coHostIds: string[];
  published: boolean;
  startDate: string;
  endDate: string;
  locationName: string;
  spotsTotal: number;
  spotsAvailable: number;
  titleDe: string;
  titleEn: string;
  descriptionDe: string;
  descriptionEn: string;
};

export type DbRegistration = {
  id: string;
  eventId: string;
  name: string;
  email: string;
  message?: string;
  createdAt: string;
};

export const databaseArchitectureTodo = {
  recommended:
    "Use Postgres with Prisma or Drizzle, or Supabase for database + auth.",
  tables: ["users", "events", "event_cohosts", "registrations"],
  permissionRule:
    "Admins can edit all events. Hosts can edit own events. Co-hosts can edit only assigned events.",
  emailTodo:
    "Send registration confirmation and internal notification via Resend, Postmark, or Pretix webhook."
};
