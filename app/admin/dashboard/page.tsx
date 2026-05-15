import { listContacts } from "@/lib/db/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const rows = listContacts(500);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Inbox</h1>
        <p className="text-white/50 text-sm mt-1">
          Messages from the contact form (SQLite).
        </p>
      </div>
      {rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 p-12 text-center text-white/40">
          No messages yet.
        </div>
      ) : (
        <div className="grid gap-4">
          {rows.map((r) => (
            <article
              key={r.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-[#2F6BFF]/40 transition-colors"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <p className="font-semibold">{r.name}</p>
                <time className="text-xs text-white/40">{r.created_at}</time>
              </div>
              <p className="text-sm text-[#2F6BFF] mb-2">{r.email}</p>
              <p className="text-sm text-white/80 whitespace-pre-wrap leading-relaxed">
                {r.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
