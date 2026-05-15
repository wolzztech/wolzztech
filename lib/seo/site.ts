export const site = {
  name: "Wolzz",
  legalName: "Wolzz",
  title: "Wolzz — Software Agency",
  tagline: "We Build. We Ship. We Deliver.",
  description:
    "Wolzz is a premium software agency for founders and product teams — web apps, mobile, UI/UX, AI integration, and full-stack engineering that ships on real deadlines.",
  shortDescription:
    "Premium software agency shipping fast, secure, future-ready digital products.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://wolzz.com",
  locale: "en_US",
  email: "wolzztech@gmail.com",
  logo: "/Logo-White-Horizontal.png",
  ogImage: "/Icon_logo.jpg",
  // twitter: "@wolzz",
  keywords: [
    "software agency",
    "web development agency",
    "app development",
    "custom software development",
    "UI UX design agency",
    "full stack development",
    "Next.js development",
    "React development",
    "MVP development",
    "product engineering",
    "AI integration",
    "startup development",
    "Wolzz",
  ],
  social: {
    // linkedin: "https://linkedin.com/company/wolzz",
    // twitter: "https://twitter.com/wolzz",
    github: "https://github.com/wolzztech",
  },
} as const;

export function absoluteUrl(path = ""): string {
  const base = site.url.replace(/\/$/, "");
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
