import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { servicePageBySlug, servicePages } from "@/lib/service-pages";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { FancyButton } from "@/components/ui/fancy-button";
import { Reveal } from "@/components/ui/reveal";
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

// Solo existen las páginas de service-pages.ts; cualquier otra ruta es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = servicePageBySlug((await params).slug);
  if (!s) return {};
  return pageMetadata({
    title: s.title,
    description: s.description,
    path: `/servicios/${s.slug}`,
    keywords: s.keywords,
  });
}

export default async function ServicioPage({ params }: Props) {
  const s = servicePageBySlug((await params).slug);
  if (!s) notFound();

  const path = `/servicios/${s.slug}`;
  const breadcrumb = [
    { name: "Inicio", href: "/" },
    { name: "Servicios", href: "/servicios" },
    { name: s.name, href: path },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumb} />
      <WebPageJsonLd path={path} name={s.h1} description={s.description} breadcrumb={breadcrumb} />
      <ServiceJsonLd
        path={path}
        name={s.h1}
        description={s.intro}
        serviceType={s.name}
        includes={s.includes}
        image={s.img}
      />
      <FaqJsonLd items={s.faqs} path={path} />

      <PageHero eyebrow="Servicios" title={s.h1} description={s.intro} breadcrumb={breadcrumb} />

      <section className="pb-12">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight">Qué incluye</h2>
              <ul className="mt-5 grid gap-3">
                {s.includes.map((i) => (
                  <li key={i} className="flex items-start gap-3 leading-snug">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <FancyButton href={quoteHref(s.name)} label="Solicitar cotización" />
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border">
              <Image
                src={s.img}
                alt={s.imgAlt}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="max-w-3xl space-y-12">
            {s.sections.map((sec) => (
              <div key={sec.h2} data-reveal>
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {sec.h2}
                </h2>
                {sec.p.map((p) => (
                  <p key={p} className="mt-4 leading-relaxed text-muted">{p}</p>
                ))}
                {sec.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-brand">
                    {sec.list.map((l) => (
                      <li key={l} className="leading-relaxed">{l}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Cómo trabajamos
          </h2>
          <Reveal as="ol" stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st.title} className="rounded-3xl border border-border bg-card/50 p-6">
                <span className="font-mono text-sm font-semibold text-accent-ink" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="mt-2 font-semibold">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{st.text}</p>
              </li>
            ))}
          </Reveal>
        </Container>
      </section>

      <FaqSection items={s.faqs} className="py-14" />
      <RelatedLinks magnitudes={s.magnitudes} articles={s.articles} />
      <PageCta subject={s.name} />
    </>
  );
}
