import { heroTeam } from "./data";

export function HeroTeam() {
  return (
    <div className="mt-16 min-w-0 lg:mt-24">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#2F6BFF]">
            Team
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
            People behind the pixels
          </h2>
        </div>
        <p className="max-w-md text-sm text-white/45">
          Builders, designers, and strategists working as one squad on your
          roadmap.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {heroTeam.map((m) => (
          <article
            key={m.name}
            data-team-card
            className="flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-6 transition-colors duration-500 hover:border-[#2F6BFF]/45 hover:shadow-[0_0_40px_rgba(47,107,255,0.12)]"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2F6BFF]/20 text-base font-black tracking-tight text-[#2F6BFF]">
              {m.initials}
            </div>
            <h3 className="mt-5 text-lg font-bold text-white">{m.name}</h3>
            <p className="mt-1 text-sm text-white/50">{m.role}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
