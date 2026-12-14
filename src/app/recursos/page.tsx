import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { articles } from "@/lib/articles";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { PageCta } from "@/components/sections/page-cta";
import { BreadcrumbJsonLd, WebPageJsonLd } from "@/components/seo/json-ld";

const DESCRIPTION =
  "Guías claras sobre calibración, calificación y mapeo térmico: intervalos, certificados, NOM-059 y más, con fuentes oficiales y ejemplos prácticos.";

export const metadata: Metadata = pageMetadata({
  title: "Guías de calibración y metrología",
  description: DESCRIPTION,
  path: "/recursos",
  keywords: ["guías de metrología", "qué es calibración", "mapeo térmico NOM-059"],
});

const breadcrumb = [
  { name: "Inicio", href: "/" },
  { name: "Recursos", href: "/recursos" },
];

export default function RecursosPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumb} />
      <WebPageJsonLd
        type="CollectionPage"
        path="/recursos"
        name="Guías de calibración y metrología"
        description={DESCRIPTION}
        breadcrumb={breadcrumb}
      />
      <PageHero
        eyebrow="Centro de conocimiento"
        title="Guías de calibración y metrología"
        description="Respuestas directas a las dudas que surgen al calibrar, calificar y preparar una auditoría."
        breadcrumb={breadcrumb}
      />
      <section className="py-8">
        <Container>
          <Reveal stagger className="grid gap-5 md:grid-cols-2">
            {articles.map((a) => (
              <article
                key={a.slug}
                className="relative flex flex-col rounded-3xl border border-border bg-card/50 p-7 hover:border-brand/50"
              >
                <p className="text-xs text-muted">
                  {a.category} · {a.minutes} min de lectura
                </p>
                <h2 className="mt-3 text-balance font-display text-xl font-semibold leading-snug">
                  {/* El ::after extiende el enlace a toda la tarjeta sin
                      anidar el texto completo dentro del <a>. */}
                  <Link
                    href={`/recursos/${a.slug}`}
                    className="after:absolute after:inset-0 after:rounded-3xl hover:text-brand"
                  >
                    {a.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{a.description}</p>
              </article>
            ))}
          </Reveal>
        </Container>
      </section>
      <PageCta
        subject="Asesoría en metrología"
        title="¿No encontraste tu respuesta?"
        text="Pregúntanos directamente y te orientamos según tu equipo y tu proceso."
      />
    </>
  );
}
