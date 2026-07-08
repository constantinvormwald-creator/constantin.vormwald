import type { DbRegistration } from "@/lib/db/schema";

const mockRegistrations: DbRegistration[] = [];

export async function saveRegistration(
  registration: Omit<DbRegistration, "id" | "createdAt">
) {
  const saved: DbRegistration = {
    ...registration,
    id: `reg_${Date.now()}`,
    createdAt: new Date().toISOString()
  };

  mockRegistrations.push(saved);

  // TODO: Replace this in-memory mock with a database insert before launch.
  // TODO: Send confirmation email to participant and notification to host.
  return saved;
}

export function getMockRegistrations() {
  return mockRegistrations;
}
