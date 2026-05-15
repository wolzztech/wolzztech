import type { Metadata } from "next";
import { MarketingPage } from "@/components/layout/MarketingPage";
import { PageSeo } from "@/components/seo/PageSeo";
import { createPageMetadata } from "@/lib/seo/metadata";
import { seoPages } from "@/lib/seo/pages";
import Link from "next/link";

export const metadata: Metadata = createPageMetadata(seoPages.about);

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

const stats = [
  { value: "20+", label: "Products shipped" },
  { value: "5+", label: "Years building" },
  { value: "99%", label: "Client retention" },
  { value: "0", label: "Missed deadlines" },
];

const fits = [
  {
    emoji: "🚀",
    title: "Seed-stage founders",
    body: "You need an MVP that looks funded. We make it happen fast, without cutting corners that haunt you later.",
  },
  {
    emoji: "📈",
    title: "Series A–B product teams",
    body: "You have traction but your codebase or design system is slowing you down. We come in as senior reinforcement.",
  },
  {
    emoji: "🏗️",
    title: "Teams rebuilding from scratch",
    body: "You outgrew v1. We architect and ship v2 with the discipline of a company that has done this before.",
  },
];

export default function AboutPage() {
  return (
    <PageSeo page="about">
    <MarketingPage
      eyebrow="About"
      title="We are Wolzz"
      subtitle="A software agency built for founders and product leaders who want cinematic quality without sacrificing speed — shipping is the strategy."
    >

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-6 text-center"
          >
            <p className="text-3xl font-bold text-white">{s.value}</p>
            <p className="mt-1 text-xs text-white/45 uppercase tracking-widest">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Pillars */}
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

      {/* Who we work best with */}
      <div className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-white/40">Who we work best with</p>
          <h2 className="text-2xl font-bold">Built for a specific kind of builder</h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-5">
          {fits.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-6"
            >
              <span className="text-2xl">{f.emoji}</span>
              <h3 className="mt-3 text-base font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-white/55 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pull quote */}
      <div className="rounded-2xl border border-white/10 p-8 sm:p-10 bg-black/30 relative overflow-hidden">
        <span className="absolute -top-4 -left-2 text-8xl text-white/5 font-serif select-none">&ldquo;</span>
        <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-3xl font-light italic">
          Wolzz combines senior engineering with art-direction level UI craft. Whether
          you are validating a new idea or hardening a platform under real traffic, we
          bring a calm, senior presence and an execution engine that does not flinch.
        </p>
      </div>

      {/* CTA */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-600/20 to-transparent p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold">Sound like a fit?</h3>
          <p className="mt-1 text-sm text-white/55">
            Tell us what you are building — we will respond with a plan and timeline within 24 hours.
          </p>
        </div>
        <Link
          href="/contact"
          className="shrink-0 inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 transition-colors px-6 py-3 text-sm font-semibold text-white"
        >
          Let&apos;s talk →
        </Link>
      </div>

    </MarketingPage>
    </PageSeo>
  );
}