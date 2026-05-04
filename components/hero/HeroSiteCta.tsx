import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSiteCta() {
  return (
    <div
      data-site-cta
      className="mt-16 min-w-0 lg:mt-20"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#2F6BFF]/25 via-white/[0.04] to-transparent px-6 py-12 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#2F6BFF]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-2xl text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#2F6BFF]">
            Next step
          </p>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
            Have a product worth shipping?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-white/55 sm:text-base">
            Tell us what you are building — we will reply with a clear plan,
            timeline, and how we can help.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2F6BFF] px-8 py-4 text-sm font-semibold tracking-wide shadow-[0_0_40px_rgba(47,107,255,0.45)] transition-all hover:shadow-[0_0_60px_rgba(47,107,255,0.65)] hover:brightness-110"
          >
            Start a project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
