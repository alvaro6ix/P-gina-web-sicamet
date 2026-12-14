import { articles } from "./articles";
import { magnitudes } from "./magnitudes";
import { servicePages } from "./service-pages";

/**
 * Todas las rutas indexables. La usan el sitemap y (a través de él) IndexNow.
 *
 * `lastModified` se escribe a mano a propósito: antes se usaba `new Date()` y
 * CADA petición del sitemap devolvía una fecha nueva, así que Google terminaba
 * ignorando el campo. Al tocar el contenido de una página, actualiza su fecha.
 */
type Route = {
  path: string;
  priority: number;
  freq: "weekly" | "monthly" | "yearly";
  lastModified: string;
};

const CONTENT_DATE = "2026-12-14";

export const routes: Route[] = [
  { path: "/", priority: 1, freq: "weekly", lastModified: CONTENT_DATE },
  { path: "/servicios", priority: 0.9, freq: "monthly", lastModified: CONTENT_DATE },
  ...servicePages.map((s) => ({
    path: `/servicios/${s.slug}`,
    priority: 0.9,
    freq: "monthly" as const,
    lastModified: CONTENT_DATE,
  })),
  { path: "/acreditaciones", priority: 0.8, freq: "monthly", lastModified: CONTENT_DATE },
  ...magnitudes.map((m) => ({
    path: `/acreditaciones/${m.slug}`,
    priority: 0.8,
    freq: "monthly" as const,
    lastModified: CONTENT_DATE,
  })),
  { path: "/recursos", priority: 0.7, freq: "weekly", lastModified: CONTENT_DATE },
  ...articles.map((a) => ({
    path: `/recursos/${a.slug}`,
    priority: 0.7,
    freq: "monthly" as const,
    lastModified: a.updated,
  })),
  { path: "/nosotros", priority: 0.7, freq: "monthly", lastModified: CONTENT_DATE },
  { path: "/certificados", priority: 0.7, freq: "monthly", lastModified: "2026-10-27" },
  { path: "/contacto", priority: 0.8, freq: "yearly", lastModified: CONTENT_DATE },
  { path: "/centro-de-quejas", priority: 0.4, freq: "yearly", lastModified: "2026-08-25" },
];
