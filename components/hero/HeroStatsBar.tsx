import { heroStats } from "./data";

export function HeroStatsBar() {
  return (
    <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {heroStats.map((s) => (
        <div
          key={s.label}
          data-stat-card
          className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-5 text-center hover:border-[#2F6BFF]/40 transition-colors"
        >
          <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {s.value}
          </p>
          <p className="mt-1 text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-white/45">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
