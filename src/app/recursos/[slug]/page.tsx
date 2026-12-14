import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { articleBySlug, articles } from "@/lib/articles";
import { site } from "@/lib/content";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { FaqSection } from "@/components/sections/faq-section";
import { PageCta } from "@/components/sections/page-cta";
import { RelatedLinks } from "@/components/sections/related-links";
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
  FaqJsonLd,
  WebPageJsonLd,
} from "@/components/seo/json-ld";

type Props = { params: Promise<{ slug: string }> };

// Solo existen los artículos de articles.ts; cualquier otra ruta es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  if (!a) return {};
  return pageMetadata({
    title: a.seoTitle,
    description: a.description,
    path: `/recursos/${a.slug}`,
    keywords: a.keywords,
    article: { published: a.published, updated: a.updated },
  });
}

const fecha = (iso: string) =>
  new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${iso}T12:00:00Z`),
  );

export default async function ArticuloPage({ params }: Props) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();

  const { default: Body } = await import(`@/content/recursos/${a.slug}.mdx`);
  const path = `/recursos/${a.slug}`;
  const breadcrumb = [
    { name: "Inicio", href: "/" },
    { name: "Recursos", href: "/recursos" },
    { name: a.seoTitle, href: path },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumb} />
      <WebPageJsonLd path={path} name={a.title} description={a.description} breadcrumb={breadcrumb} />
      <ArticleJsonLd article={a} />
      <FaqJsonLd items={a.faqs} path={path} />

      <PageHero eyebrow={a.category} title={a.title} breadcrumb={breadcrumb} />

      <Container>
        <article className="max-w-3xl">
          <p className="text-sm text-muted">
            Por el equipo de {site.name} · Actualizado el{" "}
            <time dateTime={a.updated}>{fecha(a.updated)}</time> · {a.minutes} min de lectura
          </p>
          {a.reviewedBy && (
            <p className="mt-1 text-sm text-muted">
              Revisión técnica: {a.reviewedBy.name}, {a.reviewedBy.role}
            </p>
          )}

          {/* Respuesta directa antes del desarrollo: quien tiene prisa se va con
              ella, y es el fragmento que citan los buscadores con IA. */}
          <div className="mt-8 rounded-2xl bg-brand-soft p-6">
            <h2 className="text-sm font-semibold text-brand">Respuesta corta</h2>
            <p className="mt-2 text-lg leading-relaxed">{a.answer}</p>
          </div>

          <div className="mt-8 text-[1.05rem]">
            <Body />
          </div>

          <section className="mt-14 border-t border-border pt-6">
            <h2 className="text-sm font-semibold">Fuentes</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {a.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-brand"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </Container>

      <FaqSection items={a.faqs} className="py-16" />
      <RelatedLinks services={a.services} magnitudes={a.magnitudes} />
      <PageCta subject={a.title} title="¿Lo vemos en tu caso?" />
    </>
  );
}
