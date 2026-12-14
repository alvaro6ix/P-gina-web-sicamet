import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { routes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: new Date(`${r.lastModified}T12:00:00Z`),
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
