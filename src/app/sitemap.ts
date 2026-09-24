import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

/**
 * Fecha de última revisión real del contenido. Se escribe a mano a propósito:
 * antes se usaba `new Date()`, así que CADA petición del sitemap devolvía un
 * `lastmod` nuevo y Google terminaba ignorando el campo (le dice «todo cambió
 * hoy», que es la misma señal que «no sé cuándo cambió»). Al tocar el contenido
 * de una página, actualiza su fecha aquí.
 */
const routes = [
  { path: "/", priority: 1, freq: "weekly" as const, lastModified: "2026-08-25" },
  { path: "/servicios", priority: 0.9, freq: "monthly" as const, lastModified: "2026-08-25" },
  { path: "/acreditaciones", priority: 0.8, freq: "monthly" as const, lastModified: "2026-08-25" },
  { path: "/nosotros", priority: 0.8, freq: "monthly" as const, lastModified: "2026-08-25" },
  { path: "/certificados", priority: 0.7, freq: "monthly" as const, lastModified: "2026-08-25" },
  { path: "/contacto", priority: 0.7, freq: "yearly" as const, lastModified: "2026-08-25" },
  { path: "/centro-de-quejas", priority: 0.5, freq: "yearly" as const, lastModified: "2026-08-25" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: new Date(`${r.lastModified}T12:00:00Z`),
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
