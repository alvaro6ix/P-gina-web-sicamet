import type { Metadata } from "next";
import { site } from "./content";

/**
 * Constructor único de metadatos por página.
 *
 * POR QUÉ EXISTE: Next hereda `openGraph`/`twitter` del layout raíz cuando una
 * página no los define. Antes, TODAS las páginas internas se compartían en redes
 * con el título y la descripción de la portada («SICAMET | Metrología y
 * Calibración Acreditada»), así que /servicios y /contacto se veían idénticas al
 * pegarse en WhatsApp, LinkedIn o Slack. Aquí se arma el bloque completo
 * (title + description + canonical + OG + Twitter) a partir de un solo dato.
 */

/**
 * Imagen de marca compartida (`src/app/opengraph-image.tsx`, 1200x630).
 *
 * HAY QUE REPETIRLA EN CADA PAGINA: la convencion de archivo solo se aplica
 * sola mientras la pagina NO declare su propio bloque `openGraph`. En cuanto
 * una pagina lo declara, ese bloque REEMPLAZA al heredado y la imagen se cae —
 * /servicios y /contacto salieron sin miniatura hasta que se agrego esto.
 * La URL es relativa: `metadataBase` (layout raiz) la vuelve absoluta.
 */
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "SICAMET — Laboratorio de metrología y calibración acreditado ISO/IEC 17025",
};
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  robots,
  article,
}: {
  /** Título corto de la página (el layout le añade « | SICAMET»). */
  title: string;
  description: string;
  /** Ruta absoluta desde la raíz, p. ej. "/servicios". */
  path: string;
  keywords?: string[];
  robots?: Metadata["robots"];
  /** Fechas (AAAA-MM-DD) si la página es un artículo. */
  article?: { published: string; updated: string };
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    ...(robots ? { robots } : {}),
    alternates: { canonical: path },
    openGraph: {
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.published,
            modifiedTime: article.updated,
          }
        : { type: "website" as const }),
      locale: "es_MX",
      url: `${site.url}${path}`,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
