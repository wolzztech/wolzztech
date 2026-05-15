import { teamMembers } from "@/lib/team";
import { absoluteUrl, site } from "./site";

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.legalName,
    url: site.url,
    logo: absoluteUrl(site.logo),
    image: absoluteUrl(site.ogImage),
    description: site.description,
    email: site.email,
    sameAs: Object.values(site.social),
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };
}

export function professionalServiceJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    image: absoluteUrl(site.ogImage),
    logo: absoluteUrl(site.logo),
    description: site.description,
    email: site.email,
    priceRange: "$$",
    areaServed: "Worldwide",
    serviceType: [
      "Web Development",
      "Mobile App Development",
      "UI/UX Design",
      "Custom Software Development",
      "AI Integration",
      "Cloud & DevOps",
    ],
    sameAs: Object.values(site.social),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageJsonLd(input: {
  name: string;
  description: string;
  path: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(input.path)}#webpage`,
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };
}

export function contactPageJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${absoluteUrl("/contact")}#contactpage`,
    name: "Contact Wolzz",
    description:
      "Get in touch with Wolzz for web development, app development, and product engineering.",
    url: absoluteUrl("/contact"),
    mainEntity: { "@id": `${site.url}/#organization` },
  };
}

export function teamPageJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${absoluteUrl("/team")}#teampage`,
    name: "Wolzz Team",
    description:
      "Meet the Wolzz team — engineers, designers, and strategists behind premium digital products.",
    url: absoluteUrl("/team"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: teamMembers.map((member, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Person",
          name: member.name,
          jobTitle: member.role,
          description: member.bio,
          worksFor: { "@id": `${site.url}/#organization` },
          ...(member.image ? { image: absoluteUrl(member.image) } : {}),
        },
      })),
    },
  };
}

export function homeJsonLd(): JsonLd[] {
  return [
    webPageJsonLd({
      name: "Wolzz — Software Agency",
      description: site.description,
      path: "/",
    }),
    professionalServiceJsonLd(),
  ];
}

export function pageJsonLd(input: {
  title: string;
  description: string;
  path: string;
  breadcrumbs: { name: string; path: string }[];
}): JsonLd[] {
  return [
    organizationJsonLd(),
    breadcrumbJsonLd(input.breadcrumbs),
    webPageJsonLd({
      name: input.title,
      description: input.description,
      path: input.path,
    }),
  ];
}
