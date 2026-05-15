import type { ReactNode } from "react";

type MarketingPageProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export function MarketingPage({
  eyebrow,
  title,
  subtitle,
  children,
}: MarketingPageProps) {
  return (
    <main
      id="main-content"
      className="min-h-screen text-white pt-24 sm:pt-28 pb-20 px-5 sm:px-8 max-w-6xl mx-auto relative"
    >
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(47,107,255,0.35),_transparent_65%)] blur-3xl opacity-70" />
      <div className="relative">
        <p className="text-[11px] tracking-[0.35em] uppercase text-[#2F6BFF] animate-fade-rise">
          {eyebrow}
        </p>
        <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] animate-fade-rise">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-base text-white/55 leading-relaxed animate-fade-rise">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-12 space-y-10">{children}</div>}
      </div>
    </main>
  );
}
