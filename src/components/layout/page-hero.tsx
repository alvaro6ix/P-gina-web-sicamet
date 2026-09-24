import Link from "next/link";
import { Container } from "@/components/ui/container";
import { HeadingReveal } from "@/components/ui/heading-reveal";

/**
 * Encabezado reutilizable para páginas internas con migaja de pan.
 * Si se pasa `aside`, el encabezado se parte en dos columnas: el visual a la
 * IZQUIERDA y el texto a la derecha (en móvil, texto arriba y visual abajo).
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  aside,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  breadcrumb: { name: string; href: string }[];
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-12 pt-36">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
      <div
        className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]"
        aria-hidden
      />
      <Container className="relative">
        <div
          className={
            aside
              ? "grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
              : undefined
          }
        >
          {aside && <div className="order-2 w-full lg:order-1">{aside}</div>}
          <div className={aside ? "order-1 lg:order-2" : undefined}>
            {/* Migaja como lista ORDENADA dentro de una <nav> etiquetada: es
                lo que hace que un lector de pantalla la anuncie como «ruta de
                navegacion, 2 elementos» en vez de leer «Inicio / Servicios»
                como texto suelto. La separacion se pinta con ::before en CSS
                para que la barra no se lea en voz alta. */}
            <nav aria-label="Ruta de navegación">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
                {breadcrumb.map((b, i) => (
                  <li key={b.href} className="flex items-center gap-1.5">
                    {i > 0 && (
                      <span className="text-border" aria-hidden>
                        /
                      </span>
                    )}
                    {i === breadcrumb.length - 1 ? (
                      <span className="text-brand" aria-current="page">
                        {b.name}
                      </span>
                    ) : (
                      <Link href={b.href} className="hover:text-foreground">
                        {b.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            {eyebrow && (
              <span className="mt-6 inline-block text-xs font-medium uppercase tracking-[0.2em] text-brand">
                {eyebrow}
              </span>
            )}
            <HeadingReveal
              as="h1"
              className="mt-3 max-w-3xl text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
            >
              {title}
            </HeadingReveal>
            {description && (
              <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
