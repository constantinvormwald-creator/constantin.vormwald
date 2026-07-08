import { events, eventTypeLabels } from "@/data/events";
import { pageCopy } from "@/content/copy";
import type { Locale } from "@/i18n/routing";
import { canEditEvent, demoUsers } from "@/lib/auth/permissions";
import { databaseArchitectureTodo } from "@/lib/db/schema";
import { formatDateTimeRange } from "@/lib/format";

type AdminPanelProps = {
  locale: Locale;
};

export function AdminPanel({ locale }: AdminPanelProps) {
  const copy = pageCopy[locale].admin;
  const activeUser = demoUsers[0];

  return (
    <div className="grid gap-8">
      <section className="rounded-sm border border-line bg-paper p-5">
        <p className="text-sm font-semibold text-forest">
          {locale === "de" ? "Mock Login" : "Mock login"}
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <label className="grid gap-2 text-sm font-medium text-graphite">
            {locale === "de" ? "Aktive Rolle" : "Active role"}
            <select className="rounded-sm border border-line bg-bone px-3 py-3">
              {demoUsers.map((user) => (
                <option key={user.id}>
                  {user.name} - {user.role}
                </option>
              ))}
            </select>
          </label>
          <div className="md:col-span-2">
            <p className="text-sm leading-6 text-muted">{copy.protectedNotice}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{copy.permissionNotice}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4">
        {events.map((event) => {
          const canEdit = canEditEvent(activeUser, event);
          const dateTime = formatDateTimeRange(locale, event.startDate, event.endDate);

          return (
            <article key={event.id} className="rounded-sm border border-line bg-bone p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">
                    {eventTypeLabels[event.type][locale]}
                  </span>
                  <h2 className="mt-2 font-serif text-2xl text-ink">
                    {event.title[locale]}
                  </h2>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    event.published
                      ? "bg-forest text-bone"
                      : "bg-sand text-graphite"
                  }`}
                >
                  {event.published
                    ? locale === "de"
                      ? "veröffentlicht"
                      : "published"
                    : locale === "de"
                      ? "Entwurf"
                      : "draft"}
                </span>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-4">
                <label className="grid gap-2 text-sm font-medium text-graphite md:col-span-2">
                  {locale === "de" ? "Titel" : "Title"}
                  <input
                    defaultValue={event.title[locale]}
                    disabled={!canEdit}
                    className="rounded-sm border border-line bg-paper px-3 py-3 disabled:opacity-60"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-graphite">
                  {locale === "de" ? "Datum" : "Date"}
                  <input
                    defaultValue={dateTime.date}
                    disabled={!canEdit}
                    className="rounded-sm border border-line bg-paper px-3 py-3 disabled:opacity-60"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-graphite">
                  {locale === "de" ? "Plätze" : "Spots"}
                  <input
                    defaultValue={`${event.spotsAvailable}/${event.spotsTotal}`}
                    disabled={!canEdit}
                    className="rounded-sm border border-line bg-paper px-3 py-3 disabled:opacity-60"
                  />
                </label>
              </div>

              <div className="mt-5 grid gap-3 text-sm text-muted md:grid-cols-3">
                <p>
                  <span className="font-semibold text-ink">Host: </span>
                  {event.host.name}
                </p>
                <p>
                  <span className="font-semibold text-ink">Co-hosts: </span>
                  {event.coHosts.map((host) => host.name).join(", ") || "-"}
                </p>
                <p>
                  <span className="font-semibold text-ink">
                    {locale === "de" ? "Recht: " : "Permission: "}
                  </span>
                  {canEdit
                    ? locale === "de"
                      ? "bearbeiten"
                      : "can edit"
                    : locale === "de"
                      ? "nur lesen"
                      : "read only"}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  disabled={!canEdit}
                  className="rounded-full border border-forest bg-forest px-4 py-2 text-sm font-semibold text-bone disabled:cursor-not-allowed disabled:border-line disabled:bg-sand disabled:text-muted"
                >
                  {locale === "de" ? "Speichern" : "Save"}
                </button>
                <button
                  disabled={!canEdit}
                  className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-graphite disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {event.published
                    ? locale === "de"
                      ? "Depublizieren"
                      : "Unpublish"
                    : locale === "de"
                      ? "Veröffentlichen"
                      : "Publish"}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      <section className="rounded-sm border border-line bg-dusk p-5 text-bone">
        <h2 className="font-serif text-2xl">
          {locale === "de" ? "Architektur-TODOs" : "Architecture TODOs"}
        </h2>
        <div className="mt-4 grid gap-3 text-sm leading-6 text-bone/78">
          <p>{databaseArchitectureTodo.recommended}</p>
          <p>{databaseArchitectureTodo.permissionRule}</p>
          <p>{databaseArchitectureTodo.emailTodo}</p>
        </div>
      </section>
    </div>
  );
}
