import { heroTech } from "./data";

export function HeroTechStrip() {
  return (
    <div className="mt-12 lg:mt-16 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {heroTech.map((t) => (
        <span
          key={t}
          className="rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs font-semibold text-white/50 hover:text-white hover:border-[#2F6BFF]/50 transition-colors"
        >
          {t}
        </span>
      ))}
    </div>
  );
}
