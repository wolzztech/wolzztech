import { Clock, Mail, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";

const steps = [
  { n: "01", title: "You reach out", body: "Share goals, timeline, and any links or references." },
  { n: "02", title: "We respond fast", body: "A clear plan, scope options, and honest risks within 24 hours." },
  { n: "03", title: "We ship together", body: "Tight loops, async updates, and production-ready delivery." },
];

const social = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Twitter", href: "https://x.com/wolzztech" },
  { label: "GitHub", href: "https://github.com/wolzztech" },
];

export function ContactAside() {
  return (
    <aside className="space-y-5">
      <div className="relative overflow-hidden rounded-2xl border border-[#2F6BFF]/30 bg-gradient-to-br from-[#2F6BFF]/20 via-white/[0.04] to-transparent p-6 sm:p-7">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,_rgba(47,107,255,0.45),_transparent_65%)] blur-2xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2F6BFF]/40 bg-[#2F6BFF]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#7aa3ff]">
            <Sparkles className="h-3.5 w-3.5" />
            New projects welcome
          </div>
          <h2 className="mt-4 text-2xl font-black tracking-tight text-white">
            Let&apos;s make something people remember
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/55">
            From MVPs to platform rebuilds — we bring senior engineering and art-direction
            level UI without the agency bloat.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <a
          href="mailto:wolzztech@gmail.com"
          className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#2F6BFF]/40"
        >
          <Mail className="h-5 w-5 text-[#2F6BFF]" />
          <p className="mt-3 text-xs uppercase tracking-widest text-white/40">Email</p>
          <p className="mt-1 text-sm font-semibold text-white group-hover:text-[#7aa3ff] transition-colors">
          wolzztech@gmail.com
          </p>
        </a>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <Clock className="h-5 w-5 text-[#2F6BFF]" />
          <p className="mt-3 text-xs uppercase tracking-widest text-white/40">Response time</p>
          <p className="mt-1 text-sm font-semibold text-white">Under 24 hours</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:col-span-2 lg:col-span-1">
          <MapPin className="h-5 w-5 text-[#2F6BFF]" />
          <p className="mt-3 text-xs uppercase tracking-widest text-white/40">Based in</p>
          <p className="mt-1 text-sm font-semibold text-white">Remote · Worldwide</p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-6">
        <p className="text-xs uppercase tracking-widest text-white/40">How it works</p>
        <ul className="mt-4 space-y-4">
          {steps.map((step) => (
            <li key={step.n} className="flex gap-4">
              <span className="text-sm font-black text-[#2F6BFF]">{step.n}</span>
              <div>
                <p className="text-sm font-bold text-white">{step.title}</p>
                <p className="mt-1 text-sm text-white/50 leading-relaxed">{step.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        {social.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white/60 transition-colors hover:border-[#2F6BFF]/40 hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
