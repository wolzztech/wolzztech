import { Mouse } from "lucide-react";

export function HeroScrollHint() {
  return (
    <div className="mt-14 lg:mt-20 flex items-center gap-3 text-[10px] sm:text-xs tracking-[0.35em] uppercase text-white/35">
      <Mouse className="w-4 h-4 text-[#2F6BFF]" />
      Scroll to explore
    </div>
  );
}
