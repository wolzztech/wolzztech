import type { Metadata } from "next";
import { TeamMemberPhoto } from "@/components/team/TeamMemberPhoto";
import { MarketingPage } from "@/components/layout/MarketingPage";
import { PageSeo } from "@/components/seo/PageSeo";
import { createPageMetadata } from "@/lib/seo/metadata";
import { seoPages } from "@/lib/seo/pages";
import { teamMembers } from "@/lib/team";
import Link from "next/link";

export const metadata: Metadata = createPageMetadata(seoPages.team);

export default function TeamPage() {
  return (
    <PageSeo page="team">
    <MarketingPage
      eyebrow="Team"
      title="People behind the Wolzz"
      subtitle="Builders, designers, and strategists working as one squad — senior execution, calm communication, and craft you can feel in every release."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member, index) => (
          <article
            key={member.name}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent transition-all duration-500 hover:border-[#2F6BFF]/45 hover:shadow-[0_0_50px_rgba(47,107,255,0.14)]"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[radial-gradient(circle,_rgba(47,107,255,0.4),_transparent_65%)] blur-2xl opacity-60 transition-opacity group-hover:opacity-90" />
            {member.image ? (
              <TeamMemberPhoto
                src={member.image}
                alt={member.name}
                priority={index === 0}
              />
            ) : (
              <div className="relative flex aspect-[4/5] items-center justify-center bg-gradient-to-b from-[#2F6BFF]/10 to-transparent">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-[#2F6BFF]/30 bg-[#2F6BFF]/15 text-2xl font-black tracking-tight text-[#2F6BFF]">
                  {member.initials}
                </div>
              </div>
            )}
            <div className="relative p-6">
              <h2 className="text-xl font-bold text-white">{member.name}</h2>
              <p className="mt-1 text-sm font-medium text-[#2F6BFF]">{member.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{member.bio}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-8 sm:p-10">
        <span className="pointer-events-none absolute -left-2 -top-4 select-none font-serif text-8xl text-white/5">
          &ldquo;
        </span>
        <p className="max-w-3xl text-lg font-light italic leading-relaxed text-white/80 sm:text-xl">
          We embed like a product team — async updates, transparent tradeoffs, and shared
          ownership of outcomes. When you work with Wolzz, you get the people in the room,
          not a rotating cast of contractors.
        </p>
      </div>

      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-br from-[#2F6BFF]/20 to-transparent p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <h3 className="text-xl font-bold">Want us on your roadmap?</h3>
          <p className="mt-1 text-sm text-white/55">
            Tell us what you are building — we will respond with a plan and timeline within 24 hours.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2F6BFF] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(47,107,255,0.35)] transition-all hover:brightness-110"
        >
          Let&apos;s talk →
        </Link>
      </div>
    </MarketingPage>
    </PageSeo>
  );
}
