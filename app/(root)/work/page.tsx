import { MarketingPage } from "@/components/layout/MarketingPage";
import Link from "next/link";

const cases = [
  {
    name: "Orbit Commerce",
    tag: "Next.js · Payments · Scale",
    result: "+38% conversion in 90 days",
    link: "https://malikaitools.com/",
  },
  {
    name: "Pulse Health",
    tag: "Mobile · HIPAA-minded architecture",
    result: "4.9★ sustained app rating",
    link: "https://malikaitools.com/",
  },
  {
    name: "Nebula AI",
    tag: "LLM workflows · Data platform",
    result: "60% ops time saved",
    link: "https://malikaitools.com/",
  },
];

export default function WorkPage() {
  return (
    <MarketingPage
      eyebrow="Work"
      title="Selected outcomes"
      subtitle="A snapshot of the kind of velocity, craft, and reliability we bring when stakes are high and timelines are real."
    >
      <div className="space-y-4">
        {cases.map((c, i) => (
          <div
            key={c.name}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 hover:border-[#2F6BFF]/40 transition-colors"
          >
            <div className="absolute top-0 right-0 h-32 w-32 bg-[radial-gradient(circle,_rgba(47,107,255,0.35),_transparent_65%)] blur-2xl opacity-60" />
            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <p className="text-[11px] tracking-[0.35em] uppercase text-white/35">
                  Case {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-2xl font-black">{c.name}</h2>
                <p className="mt-2 text-sm text-[#2F6BFF]">{c.tag}</p>
              </div>
              <div className="lg:text-right">
                <p className="text-xs uppercase tracking-widest text-white/40">
                  Link
                </p>
                <Link href={c.link} target="_blank" rel="noopener noreferrer">
                  Visit Now
                </Link>
                <p className="mt-1 text-lg font-bold text-white">{c.result}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F6BFF] hover:text-white transition-colors"
        >
          Want a build like this?
          <span aria-hidden>→</span>
        </Link>
      </div>
    </MarketingPage>
  );
}
