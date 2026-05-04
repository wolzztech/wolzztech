import Link from "next/link";
import { ArrowRight, MoveUpRight } from "lucide-react";

export function HeroCtas() {
  return (
    <div className="mt-10 flex w-full min-w-0 max-w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
      <Link
        href="/contact"
        className="group inline-flex w-full min-w-0 shrink-0 items-center justify-center gap-3 rounded-2xl bg-[#2F6BFF] px-5 py-4 text-sm font-semibold tracking-wide shadow-[0_0_40px_rgba(47,107,255,0.45)] hover:shadow-[0_0_60px_rgba(47,107,255,0.65)] hover:-translate-y-0.5 transition-all sm:w-auto sm:justify-start sm:px-6"
      >
        Start a project
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
      <Link
        href="/work"
        className="inline-flex w-full min-w-0 shrink-0 items-center justify-center gap-2 rounded-2xl border border-white/20 px-5 py-4 text-sm font-semibold text-white/90 hover:border-[#2F6BFF]/60 hover:bg-white/[0.04] transition-all sm:w-auto sm:justify-start sm:px-6"
      >
        View our work
        <MoveUpRight className="w-4 h-4 opacity-70" />
      </Link>
    </div>
  );
}
