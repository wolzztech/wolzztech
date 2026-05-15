import type { Metadata } from "next";
import { MarketingPage } from "@/components/layout/MarketingPage";
import { PageSeo } from "@/components/seo/PageSeo";
import { createPageMetadata } from "@/lib/seo/metadata";
import { seoPages } from "@/lib/seo/pages";
import Link from "next/link";
import { ArrowUpRight, BarChart2, Cpu, LayoutGrid, Palette, ShieldCheck, Smartphone } from "lucide-react";

export const metadata: Metadata = createPageMetadata(seoPages.services);

const items = [
  {
    title: "Product engineering",
    body: "End-to-end delivery: discovery, architecture, implementation, and launch with measurable outcomes.",
    icon: LayoutGrid,
  },
  {
    title: "Performance culture",
    body: "Core Web Vitals, caching, streaming, and runtime discipline baked into every release.",
    icon: Cpu,
  },
  {
    title: "Design systems",
    body: "Cohesive UI kits, tokens, and motion rules so your brand scales without visual drift.",
    icon: Palette,
  },
  {
    title: "Mobile excellence",
    body: "Cross-platform and native-grade flows with obsessive attention to gestures and polish.",
    icon: Smartphone,
  },
  {
    title: "Security & compliance",
    body: "Auth flows, data handling, and audit-ready infrastructure built to enterprise standards from day one.",
    icon: ShieldCheck,
  },
  {
    title: "Growth engineering",
    body: "A/B testing, analytics instrumentation, and conversion loops wired directly into the product layer.",
    icon: BarChart2,
  },
];

export default function ServicesPage() {
  return (
    <PageSeo page="services">
      <MarketingPage
        eyebrow="Services"
        title="Engineering that feels inevitable"
        subtitle="We build like an in-house team with agency velocity — tight loops, crisp communication, and code you can trust in production."
      >
        <div className="grid md:grid-cols-2 gap-5">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-[#2F6BFF]/45 hover:shadow-[0_0_50px_rgba(47,107,255,0.12)] transition-all duration-500"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2F6BFF]/15 text-[#2F6BFF]">
                    <Icon className="w-6 h-6" />
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-white/25 group-hover:text-[#2F6BFF] transition-colors" />
                </div>
                <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
                <p className="mt-2 text-sm text-white/55 leading-relaxed">{item.body}</p>
              </div>
            );
          })}
        </div>
        <div className="rounded-2xl border border-[#2F6BFF]/30 bg-gradient-to-r from-[#2F6BFF]/15 to-transparent p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white">Need a proposal fast?</p>
            <p className="text-sm text-white/50 mt-1">
              Tell us what you&apos;re building — we&apos;ll respond with a plan and timeline.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-2xl bg-[#2F6BFF] px-6 py-3 text-sm font-semibold shadow-[0_0_40px_rgba(47,107,255,0.35)] hover:brightness-110 transition-all"
          >
            Start a project
          </Link>
        </div>
      </MarketingPage>
    </PageSeo>
  );
}
