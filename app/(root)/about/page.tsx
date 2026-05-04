import { MarketingPage } from "@/components/layout/MarketingPage";

const pillars = [
  {
    title: "Precision",
    body: "We obsess over details that compound — performance budgets, accessibility, and maintainability.",
  },
  {
    title: "Partnership",
    body: "We embed like a product team: async updates, transparent tradeoffs, and shared ownership of outcomes.",
  },
  {
    title: "Taste",
    body: "Interfaces should feel expensive. Motion, typography, and micro-interactions are not optional polish.",
  },
];

export default function AboutPage() {
  return (
    <MarketingPage
      eyebrow="About"
      title="We are Wolzz"
      subtitle="A software agency built for founders and product leaders who want cinematic quality without sacrificing speed — shipping is the strategy."
    >
      <div className="grid lg:grid-cols-3 gap-5">
        {pillars.map((p) => (
          <div
            key={p.title}
            className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-6"
          >
            <h2 className="text-lg font-bold">{p.title}</h2>
            <p className="mt-3 text-sm text-white/55 leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 p-8 sm:p-10 bg-black/30">
        <p className="text-sm text-white/60 leading-relaxed max-w-3xl">
          Wolzz combines senior engineering with art-direction level UI craft. Whether
          you are validating a new idea or hardening a platform under real traffic, we
          bring a calm, senior presence and an execution engine that does not flinch.
        </p>
      </div>
    </MarketingPage>
  );
}
