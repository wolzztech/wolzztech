import type { Metadata } from "next";
import WolzzHero from "@/components/WolzzHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, homeJsonLd } from "@/lib/seo/json-ld";
import { breadcrumbsFor, seoPages } from "@/lib/seo/pages";

export const metadata: Metadata = createPageMetadata(seoPages.home);

export default function HomePage() {
  return (
    <>
      <JsonLd data={[...homeJsonLd(), breadcrumbJsonLd(breadcrumbsFor("home"))]} />
      <WolzzHero />
    </>
  );
}
