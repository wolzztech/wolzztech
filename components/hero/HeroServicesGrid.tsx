import { heroServices } from "./data";
import {
  ArrowUpRight,
  Brain,
  LayoutGrid,
  Palette,
  Smartphone,
} from "lucide-react";

const icons = {
  web: LayoutGrid,
  mobile: Smartphone,
  ux: Palette,
  brand: Palette,
  ai: Brain,
};

export function HeroServicesGrid() {
  return (
    <div className="mt-16 lg:mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] tracking-[0.35em] uppercase text-[#2F6BFF]">
            Capabilities
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-white">
            Built for serious teams
          </h2>
        </div>
        <p className="text-sm text-white/45 max-w-md">
          Modular squads, sharp execution, and a finish line obsession — pick a
          lane or combine them.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {heroServices.map((s) => {
          const Icon = icons[s.icon as keyof typeof icons];
          return (
            <article
              key={s.title}
              data-service-card
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-5 min-h-[200px] flex flex-col hover:border-[#2F6BFF]/45 hover:shadow-[0_0_40px_rgba(47,107,255,0.12)] transition-all duration-500"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_top,_rgba(47,107,255,0.18),_transparent_60%)]" />
              <div className="relative flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F6BFF]/15 text-[#2F6BFF]">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="rounded-full border border-white/10 p-2 text-white/40 group-hover:text-[#2F6BFF] group-hover:border-[#2F6BFF]/40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <h3 className="relative mt-5 text-lg font-bold text-white">
                {s.title}
              </h3>
              <p className="relative mt-2 text-sm text-white/50 leading-relaxed flex-1">
                {s.desc}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
