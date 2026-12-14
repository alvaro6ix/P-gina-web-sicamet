import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClipboardList, FileText } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { accreditationOf, magnitudeBySlug, magnitudes } from "@/lib/magnitudes";
import { PageHero } from "@/components/layout/page-hero";
import { Instrument } from "@/components/metrology/instruments";
import { Container } from "@/components/ui/container";
import { FancyButton } from "@/components/ui/fancy-button";
import { FaqSection } from "@/components/sections/faq-section";
import { PageCta, quoteHref } from "@/components/sections/page-cta";
import { RelatedLinks } from "@/components/sections/related-links";
import {
  BreadcrumbJsonLd,
  FaqJsonLd,
  ServiceJsonLd,
  WebPageJsonLd,
} from "@/components/seo/json-ld";

type Props = { params: Promise<{ slug: string }> };

// Solo existen las 12 magnitudes de magnitudes.ts; cualquier otra ruta es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return magnitudes.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = magnitudeBySlug((await params).slug);
  if (!m) return {};
  return pageMetadata({
    title: m.title,
    description: m.description,
    path: `/acreditaciones/${m.slug}`,
    keywords: m.keywords,
  });
}

export default async function MagnitudPage({ params }: Props) {
  const m = magnitudeBySlug((await params).slug);
  if (!m) notFound();

  const a = accreditationOf(m);
  const path = `/acreditaciones/${m.slug}`;
  const breadcrumb = [
    { name: "Inicio", href: "/" },
    { name: "Acreditaciones", href: "/acreditaciones" },
    { name: a.magnitude, href: path },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumb} />
      <WebPageJsonLd path={path} name={m.h1} description={m.description} breadcrumb={breadcrumb} />
      <ServiceJsonLd
        path={path}
        name={m.h1}
        description={a.detail}
        serviceType={`Acreditación ema ${a.code}, ${a.magnitude}`}
        includes={m.instruments.map((i) => i.name)}
        pdf={{ code: a.code, url: a.pdf }}
      />
      <FaqJsonLd items={m.faqs} path={path} />

      <PageHero
        eyebrow={`${a.magnitude} · Acreditación ema ${a.code}`}
        title={m.h1}
        description={m.intro}
        breadcrumb={breadcrumb}
      />

      <section className="pb-12">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight">
                Qué cubre la acreditación
              </h2>
              {/* Lista de definición: cada instrumento con su alcance al lado,
                  en el mismo par que leen el buscador y el lector de pantalla. */}
              <dl className="mt-5 divide-y divide-border rounded-3xl border border-border bg-card/50 px-6">
                {m.instruments.map((i) => (
                  <div key={i.name} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-6">
                    <dt className="font-medium">{i.name}</dt>
                    <dd className="text-sm leading-relaxed text-muted">{i.note}</dd>
                  </div>
                ))}
              </dl>

              <h2 className="mt-12 font-display text-2xl font-bold tracking-tight">
                Por qué importa
              </h2>
              <p className="mt-4 max-w-prose leading-relaxed text-muted">{m.why}</p>

              <h2 className="mt-12 font-display text-2xl font-bold tracking-tight">
                Alcance oficial
              </h2>
              <p className="mt-4 max-w-prose leading-relaxed text-muted">{a.detail}</p>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-3xl border border-border bg-card/50 p-6">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 shrink-0" aria-hidden>
                    <Instrument name={a.instrument} />
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold">{a.code}</p>
                    <p className="text-sm text-muted">Acreditada desde {m.since}</p>
                  </div>
                </div>
                <a
                  href={a.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                >
                  <FileText className="h-4 w-4" aria-hidden />
                  Ver certificado de acreditación (PDF)
                </a>
              </div>

              <div className="rounded-3xl border border-border bg-card/50 p-6">
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <ClipboardList className="h-5 w-5 text-brand" aria-hidden />
                  Para cotizar más rápido
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-brand">
                  {m.prepare.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="mt-6">
                  <FancyButton href={quoteHref(m.h1)} label="Solicitar cotización" />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <FaqSection items={m.faqs} className="py-14" />
      <RelatedLinks services={m.services} articles={m.articles} />
      <PageCta subject={m.h1} />
    </>
  );
}
