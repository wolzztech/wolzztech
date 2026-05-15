import type { ReactNode } from "react";
import { JsonLd } from "./JsonLd";
import { pageJsonLd, contactPageJsonLd, teamPageJsonLd } from "@/lib/seo/json-ld";
import { breadcrumbsFor, seoPages } from "@/lib/seo/pages";

type PageKey = keyof typeof seoPages;

type PageSeoProps = {
  page: PageKey;
  children: ReactNode;
};

export function PageSeo({ page, children }: PageSeoProps) {
  const seo = seoPages[page];
  const breadcrumbs = breadcrumbsFor(page);

  const jsonLd =
    page === "contact"
      ? [
          ...pageJsonLd({
            title: seo.title,
            description: seo.description,
            path: seo.path,
            breadcrumbs,
          }),
          contactPageJsonLd(),
        ]
      : page === "team"
        ? [
            ...pageJsonLd({
              title: seo.title,
              description: seo.description,
              path: seo.path,
              breadcrumbs,
            }),
            teamPageJsonLd(),
          ]
        : pageJsonLd({
            title: seo.title,
            description: seo.description,
            path: seo.path,
            breadcrumbs,
          });

  return (
    <>
      <JsonLd data={jsonLd} />
      {children}
    </>
  );
}
