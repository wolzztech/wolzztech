import type { MetadataRoute } from "next";
import { site } from "@/lib/seo/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.shortDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#05070c",
    theme_color: "#2F6BFF",
    icons: [
      {
        src: "/Icon_logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
