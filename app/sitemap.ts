import type { MetadataRoute } from "next";
import { seoPages } from "@/lib/seo/pages";
import { site } from "@/lib/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.values(seoPages);

  return pages.map((page) => ({
    url: `${site.url.replace(/\/$/, "")}${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : page.path === "/contact" ? 0.9 : 0.8,
  }));
}
