import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { FancyButton } from "@/components/ui/fancy-button";
import { navLinks } from "@/lib/content";
import Link from "next/link";

// Una 404 no debe indexarse ni heredar el canonical "/" del layout raíz
// (eso le decía al buscador que esta página ES la portada).
export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: true },
  alternates: { canonical: undefined },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
      <div
        className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[120px]"
        aria-hidden
      />
      <Container className="relative text-center">
        {/* Decorativo: el "404" no aporta nada leído en voz alta y el h1 ya
            dice de qué se trata la página. */}
        <p
          className="font-display text-8xl font-bold text-gradient sm:text-9xl"
          aria-hidden
        >
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
          Medición fuera de rango (error 404)
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          La página que buscas no existe o fue movida. Regresa al inicio para
          continuar.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <FancyButton href="/" label="Volver al inicio" />
          <FancyButton href="/contacto" label="Contactar" variant="outline" />
        </div>

        {/* Enlaces internos: evita que la 404 sea un callejón sin salida, tanto
            para el visitante como para el rastreo del sitio. */}
        <nav aria-label="Secciones del sitio" className="mt-10">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Quizá buscabas
          </h2>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-block rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted transition-colors hover:border-brand/50 hover:text-brand"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
