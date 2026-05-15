"use client";

import {
  Menu,
  MoveUpRight,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

function linkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-full max-w-[min(100%,380px)] flex-col border-l border-white/10 bg-[#05070c]/95 pt-[env(safe-area-inset-top)] shadow-[-40px_0_120px_rgba(47,107,255,0.12)] backdrop-blur-2xl transition-transform duration-300">
            <div className="flex items-center justify-between gap-3 px-4 py-4 border-b border-white/10 sm:px-5">
              <Link href="/" onClick={() => setOpen(false)}>
                <Image
                  src="/Logo-White-Horizontal.png"
                  alt="Wolzz"
                  width={140}
                  height={40}
                  className="h-8 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                aria-label="Close"
                className="rounded-full border border-white/15 p-2 text-white hover:bg-white/10 transition-colors"
                onClick={() => setOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="flex-1 space-y-2 overflow-y-auto px-4 py-6 sm:px-5 sm:py-8">
              {nav.map((item) => {
                const active = linkActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-sm font-semibold tracking-wide transition-colors ${
                      active
                        ? "bg-[#2F6BFF]/20 text-white border border-[#2F6BFF]/40"
                        : "text-white/70 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="space-y-3 border-t border-white/10 p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-5">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#2F6BFF] py-3 text-sm font-semibold shadow-[0_0_30px_rgba(47,107,255,0.35)]"
              >
                Let&apos;s build
                <MoveUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <header className="w-full fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2 leading-none"
            >
              <Image
                src="/transparent.png"
                alt="Wolzz logo mark"
                width={40}
                height={40}
                className="h-9 w-9 object-contain"
              />
              <Image
                src="/Logo-White-Horizontal.png"
                alt="Wolzz"
                width={150}
                height={36}
                className="h-7 sm:h-8 w-auto max-w-[132px] sm:max-w-none object-contain"
              />
            </Link>
          </div>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-wide text-white/70">
            {nav.map((item) => {
              const active = linkActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative transition-colors hover:text-white ${
                    active ? "text-white" : ""
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#2F6BFF] rounded-full shadow-[0_0_12px_#2F6BFF]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-2xl border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-wide text-white hover:border-[#2F6BFF]/60 hover:bg-[#2F6BFF]/10 transition-all"
            >
              Let&apos;s build
              <MoveUpRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" strokeWidth={2} />
            </button>
            <div className="hidden lg:flex rounded-full border border-white/15 p-2.5 text-white/80">
              <Menu className="w-5 h-5" />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
