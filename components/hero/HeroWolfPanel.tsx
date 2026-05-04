import Image from "next/image";
import { Zap, Shield, Sparkles } from "lucide-react";
import { heroFeatures } from "./data";

const iconMap = {
  zap: Zap,
  shield: Shield,
  spark: Sparkles,
};

export function HeroWolfPanel() {
  return (
    <div className="relative w-full max-w-xl mx-auto lg:mx-0 lg:max-w-none">
      <div className="absolute -top-2 right-0 lg:right-4 z-20">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/50 backdrop-blur-md px-3 py-2 text-[10px] sm:text-xs font-medium tracking-wide">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          Available for new projects
        </div>
      </div>

      <div className="relative mt-10 lg:mt-0 flex flex-col lg:flex-row items-center justify-end gap-8">
        <div className="relative w-[min(100%,420px)] aspect-square">
          <div className="absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,_rgba(47,107,255,0.45)_0%,_transparent_65%)] blur-2xl animate-pulse-slow" />
          <div
            className="relative h-full w-full p-[3px] rounded-[28%] bg-gradient-to-br from-[#2F6BFF] via-cyan-400/40 to-[#2F6BFF] shadow-[0_0_80px_rgba(47,107,255,0.35)]"
            style={{
              clipPath:
                "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          >
            <div
              className="h-full w-full overflow-hidden bg-black"
              style={{
                clipPath:
                  "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              }}
            >
              <Image
                src="/wolf.png"
                alt="Wolzz"
                fill
                priority
                className="object-cover scale-110 object-[50%_35%]"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-40 bg-[conic-gradient(from_180deg_at_50%_50%,_transparent,_rgba(47,107,255,0.35),_transparent)] animate-spin-slow" />
        </div>

        <ul className="flex w-full max-w-full min-w-0 flex-wrap justify-center gap-3 text-left sm:gap-4 lg:w-auto lg:max-w-none lg:flex-col lg:flex-nowrap lg:justify-start lg:gap-6">
          {heroFeatures.map((f) => {
            const Icon = iconMap[f.icon];
            return (
              <li
                key={f.title}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-sm hover:border-[#2F6BFF]/50 transition-colors"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2F6BFF]/15 text-[#2F6BFF]">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-sm font-semibold text-white/90">
                  {f.title}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
