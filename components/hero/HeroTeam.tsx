import { TeamMemberPhoto } from "@/components/team/TeamMemberPhoto";
import Link from "next/link";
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
            People behind the Wolzz
          </h2>
        </div>
        <p className="max-w-md text-sm text-white/45">
          Builders, designers, and strategists working as one squad on your
          roadmap.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {heroTeam.map((m, index) => (
          <article
            key={m.name}
            data-team-card
            className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent transition-colors duration-500 hover:border-[#2F6BFF]/45 hover:shadow-[0_0_40px_rgba(47,107,255,0.12)]"
          >
            {m.image ? (
              <TeamMemberPhoto
                src={m.image}
                alt={m.name}
                aspect="wide"
                priority={index === 0}
              />
            ) : (
              <div className="flex aspect-[5/4] items-center justify-center bg-[#2F6BFF]/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2F6BFF]/20 text-base font-black tracking-tight text-[#2F6BFF]">
                  {m.initials}
                </div>
              </div>
            )}
            <div className="p-6">
              <h3 className="text-lg font-bold text-white">{m.name}</h3>
              <p className="mt-1 text-sm text-white/50">{m.role}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          href="/team"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F6BFF] transition-colors hover:text-white"
        >
          Meet the full team
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
