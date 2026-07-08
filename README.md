# Konstantin Vornwald Website

Bilingual personal brand and event hub for Konstantin Vornwald, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

German is the primary locale at `/de`; English is available at `/en`.

## Admin and event data

Events currently live in `src/data/events.ts`. The admin page at `/de/admin` and `/en/admin` is a protected-flow mock with role and permission architecture in `src/lib/auth/permissions.ts`.

Registrations use a mock persistence boundary in `src/lib/db/registrations.ts`. Replace it with a database adapter before launch.
