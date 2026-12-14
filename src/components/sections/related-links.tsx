import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { articleBySlug } from "@/lib/articles";
import { magnitudeBySlug } from "@/lib/magnitudes";
import { servicePageBySlug } from "@/lib/service-pages";

type Item = { href: string; label: string; note: string };

/** Busca la ficha y falla en el build si un slug está mal escrito. */
function need<T>(x: T | undefined, what: string): T {
  if (!x) throw new Error(`Enlace relacionado inexistente: ${what}`);
  return x;
}

/**
 * Enlaces internos entre servicios, magnitudes y artículos. No es relleno: es
 * lo que le dice a Google que estas páginas forman un mismo tema.
 */
export function RelatedLinks({
  services = [],
  magnitudes = [],
  articles = [],
}: {
  services?: string[];
  magnitudes?: string[];
  articles?: string[];
}) {
  const groups: { title: string; items: Item[] }[] = [
    {
      title: "Servicios relacionados",
      items: services.map((s) => {
        const p = need(servicePageBySlug(s), s);
        return { href: `/servicios/${s}`, label: p.name, note: p.short };
      }),
    },
    {
      title: "Magnitudes acreditadas",
      items: magnitudes.map((s) => {
        const m = need(magnitudeBySlug(s), s);
        return { href: `/acreditaciones/${s}`, label: m.h1, note: `Acreditación ema ${m.code}` };
      }),
    },
    {
      title: "Para saber más",
      items: articles.map((s) => {
        const a = need(articleBySlug(s), s);
        return { href: `/recursos/${s}`, label: a.title, note: `${a.minutes} min de lectura` };
      }),
    },
  ].filter((g) => g.items.length > 0);

  return (
    <section className="py-10" aria-label="Contenido relacionado">
      <Container className="space-y-10">
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="font-display text-xl font-semibold">{g.title}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((i) => (
                <li key={i.href}>
                  <Link
                    href={i.href}
                    className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-border bg-card/50 px-5 py-4 transition-colors hover:border-brand/50"
                  >
                    <span>
                      <span className="block text-sm font-semibold leading-snug">
                        {i.label}
                      </span>
                      <span className="mt-1 block text-xs text-muted">{i.note}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
    </section>
  );
}
