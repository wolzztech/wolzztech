import type { PageSeoInput } from "./metadata";

export const seoPages = {
  home: {
    title: "Software Agency for Web, App & AI Products",
    description:
      "Wolzz ships premium web apps, mobile products, and AI-powered software for startups and product teams — senior engineering, cinematic UI, and on-time delivery.",
    path: "/",
    ogImage: "/Icon_logo.jpg",
    keywords: ["software agency homepage", "hire development team"],
  },
  services: {
    title: "Services — Web, Mobile, UI/UX & AI",
    description:
      "Product engineering, performance-focused web apps, design systems, mobile excellence, security, and growth engineering — delivered with agency velocity.",
    path: "/services",
    keywords: ["web development services", "app development services", "UI UX agency"],
  },
  work: {
    title: "Work & Case Studies",
    description:
      "Explore Wolzz client outcomes — conversion lifts, talent platforms, team management systems, and full-stack products shipped under real deadlines.",
    path: "/work",
    keywords: ["software agency portfolio", "case studies", "client projects"],
  },
  about: {
    title: "About Wolzz",
    description:
      "Wolzz is a software agency built for founders and product leaders — precision engineering, partnership, and art-direction level craft on every release.",
    path: "/about",
    keywords: ["about wolzz", "software agency team values"],
  },
  team: {
    title: "Our Team",
    description:
      "Meet the Wolzz team — full-stack developers, AI engineers, and strategists building premium digital products for founders worldwide.",
    path: "/team",
    keywords: ["wolzz team", "software developers", "engineering team"],
  },
  contact: {
    title: "Contact — Start Your Project",
    description:
      "Contact Wolzz to discuss your MVP, platform rebuild, or product roadmap. We reply within 24 hours with next steps and an honest timeline.",
    path: "/contact",
    keywords: ["contact software agency", "hire wolzz", "project inquiry"],
  },
} as const satisfies Record<string, PageSeoInput>;

export function breadcrumbsFor(
  page: keyof typeof seoPages,
): { name: string; path: string }[] {
  const items: { name: string; path: string }[] = [{ name: "Home", path: "/" }];
  if (page === "home") return items;

  const current = seoPages[page];
  const label =
    page === "services"
      ? "Services"
      : page === "work"
        ? "Work"
        : page === "about"
          ? "About"
          : page === "team"
            ? "Team"
            : "Contact";

  items.push({ name: label, path: current.path });
  return items;
}
