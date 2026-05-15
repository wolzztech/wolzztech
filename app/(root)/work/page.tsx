import type { Metadata } from "next";
import { MarketingPage } from "@/components/layout/MarketingPage";
import { PageSeo } from "@/components/seo/PageSeo";
import { createPageMetadata } from "@/lib/seo/metadata";
import { seoPages } from "@/lib/seo/pages";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = createPageMetadata(seoPages.work);

const cases = [
  {
    name: "Ajwears",
    tag: "Wordpress · Figma · SEO Optimization & Analytics",
    result: "+43% conversion in 90 days",
    link: "https://ajwears.com/",
  },
  {
    name: "Howwe",
    tag: "Laravel · React · Tailwind CSS · Hyper Pay · Flutter",
    result: "Talent Management System",
    link: "https://howwefun.com/",
  },
  {
    name: "Team Fuel",
    tag: "Laravel · React · Tailwind CSS · Firebase · Flutter",
    result: "Team Management System",
    link: "https://teamfuel.mbstack.net/",
  },
  {
    name: "Malik AI Tools",
    tag: "Next.js · Supabase · Learning",
    result: "Full Fledge Blogging Platform",
    link: "https://malikaitools.com/",
  },
  {
    name: "Malik Shehroz Ali",
    tag: "Next.js · Google Credentials · Portfolio Website",
    result: "Full Stack Developer Portfolio",
    link: "https://malikshehrozali.vercel.app/",
  },
  {
    name: "Space Zoon",
    tag: "Laravel · REST API's · Stripe · Flutter",
    result: "Wills Management System",
    link: "https://spacezone.mbcloud.space/",
  },
];

export default function WorkPage() {
  return (
    <PageSeo page="work">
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
                {/* <p className="text-xs uppercase tracking-widest text-white/40">
                  Link
                </p> */}
                <Link href={c.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  Visit Now <span><ArrowUpRight className="w-4 h-4" /></span>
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
    </PageSeo>
  );
}
