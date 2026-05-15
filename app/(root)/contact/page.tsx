import type { Metadata } from "next";
import { ContactAside } from "@/components/contact/ContactAside";
import { ContactForm } from "@/components/contact/ContactForm";
import { MarketingPage } from "@/components/layout/MarketingPage";
import { PageSeo } from "@/components/seo/PageSeo";
import { createPageMetadata } from "@/lib/seo/metadata";
import { seoPages } from "@/lib/seo/pages";

export const metadata: Metadata = createPageMetadata(seoPages.contact);

const trust = [
  { value: "24h", label: "Typical reply time" },
  { value: "20+", label: "Products shipped" },
  { value: "99%", label: "Client satisfaction" },
];

export default function ContactPage() {
  return (
    <PageSeo page="contact">
    <MarketingPage
      eyebrow="Contact"
      title="Let's build the impossible"
      subtitle="Tell us what you're shipping. We'll reply with next steps, a rough timeline, and the honest risks — no fluff."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {trust.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-center"
          >
            <p className="text-2xl font-black text-[#2F6BFF]">{item.value}</p>
            <p className="mt-1 text-xs uppercase tracking-widest text-white/40">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_380px]">
        <ContactForm />
        <ContactAside />
      </div>
    </MarketingPage>
    </PageSeo>
  );
}
