import type { EventItem } from "@/data/events";
import type { DbUserRole } from "@/lib/db/schema";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: DbUserRole;
};

export const demoUsers: AdminUser[] = [
  {
    id: "konstantin",
    name: "Konstantin Vornwald",
    email: "hallo@konstantinvornwald.de",
    role: "admin"
  },
  {
    id: "cohost-moritz",
    name: "Co-Host Platzhalter",
    email: "cohost@example.com",
    role: "cohost"
  }
];

export function canEditEvent(user: AdminUser, event: EventItem) {
  if (user.role === "admin") {
    return true;
  }

  if (event.host.id === user.id) {
    return true;
  }

  return event.coHosts.some((coHost) => coHost.id === user.id);
}
