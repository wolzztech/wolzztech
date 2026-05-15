import Link from "next/link";
import type { SVGProps } from "react";

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M22 5.8c-.7.3-1.4.5-2.2.6.8-.5 1.3-1.2 1.6-2.1-.7.4-1.6.8-2.4.9a3.8 3.8 0 0 0-6.6 2.6c0 .3 0 .6.1.8a10.8 10.8 0 0 1-7.9-4 3.8 3.8 0 0 0 1.2 5.1c-.6 0-1.1-.2-1.6-.4 0 1.8 1.2 3.3 2.9 3.7-.3 0-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.6 3.6 2.6A7.7 7.7 0 0 1 2 18.6a10.8 10.8 0 0 0 5.8 1.7c7 0 10.9-5.8 10.9-10.9v-.5c.7-.5 1.4-1.1 1.9-1.8z" />
    </svg>
  );
}

const links = [
  { href: "https://linkedin.com", icon: LinkedinIcon, label: "LinkedIn" },
  { href: "https://x.com/wolzztech", icon: TwitterIcon, label: "Twitter" },
  { href: "https://github.com/wolzztech", icon: GithubIcon, label: "GitHub" },
];

export function HeroSocialRail() {
  return (
    <div className="hidden lg:flex flex-col items-center gap-6 fixed left-4 xl:left-8 top-1/2 -translate-y-1/2 z-10">
      <div className="w-px h-16 bg-linear-to-b from-transparent via-white/25 to-transparent cursor-pointer" />
      {links.map(({ href, icon: Icon, label }) => (
        <Link
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="text-white/40 hover:text-[#2F6BFF] hover:scale-110 transition-all "
        >
          <Icon className="w-5 h-5" />
        </Link>
      ))}
      <div className="w-px h-16 bg-linear-to-b from-transparent via-white/25 to-transparent" />
    </div>
  );
}
