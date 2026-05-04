import { MarketingPage } from "@/components/layout/MarketingPage";

const posts = [
  {
    title: "Designing for perceived speed",
    excerpt: "How motion, skeleton states, and streaming UI change what “fast” feels like.",
    date: "Apr 2026",
  },
  {
    title: "The modern monolith",
    excerpt: "When a well-structured Next.js app beats microservices for most teams.",
    date: "Mar 2026",
  },
  {
    title: "Security without theater",
    excerpt: "Practical threat modeling for early-stage products that still need to ship.",
    date: "Feb 2026",
  },
];

export default function InsightsPage() {
  return (
    <MarketingPage
      eyebrow="Insights"
      title="Notes from the build floor"
      subtitle="Short essays on product engineering, performance, and the craft of shipping software people actually enjoy using."
    >
      <div className="grid gap-4">
        {posts.map((p) => (
          <article
            key={p.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7 hover:border-[#2F6BFF]/35 transition-colors cursor-default"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-bold">{p.title}</h2>
              <time className="text-xs text-white/40">{p.date}</time>
            </div>
            <p className="mt-3 text-sm text-white/55 leading-relaxed">{p.excerpt}</p>
            <p className="mt-4 text-xs font-semibold text-[#2F6BFF]">Coming soon</p>
          </article>
        ))}
      </div>
    </MarketingPage>
  );
}
