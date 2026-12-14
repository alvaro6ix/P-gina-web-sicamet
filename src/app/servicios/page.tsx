import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/content";
import { servicePages } from "@/lib/service-pages";
import { highlightBrand } from "@/lib/highlight-brand";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { ScrollSlider } from "@/components/ui/scroll-slider";
import { PhotoTilt } from "@/components/ui/photo-tilt";
import {
  BreadcrumbJsonLd,
  ServicesJsonLd,
  WebPageJsonLd,
} from "@/components/seo/json-ld";

/** Foto REAL del laboratorio por servicio (`public/img`, ver scripts/process-photos.cjs). */
const SERVICE_IMGS: Record<string, string[]> = {
  calibracion: ["/img/calibracion.webp", "/img/laboratorio.webp"],
  calificacion: ["/img/calificacion.webp"],
  consultoria: ["/img/capacitacion.webp"],
  vaisala: ["/img/vaisala.webp"],
};
const DEFAULT_IMGS = ["/img/laboratorio.webp"];

/** Páginas que no son uno de los 4 servicios base. */
const especializados = servicePages.filter(
  (p) => !services.some((s) => s.slug === p.slug),
);

export const metadata: Metadata = pageMetadata({
  title: "Servicios de calibración y calificación",
  description:
    "Servicios de calibración acreditada ISO/IEC 17025, calificación de áreas y equipos (DQ/IQ/OQ/PQ), consultoría, capacitación y soporte Vaisala.",
  path: "/servicios",
  keywords: [
    "calibración acreditada",
    "calificación de equipos",
    "mapeo térmico",
    "DQ IQ OQ PQ",
    "ISO 14644",
    "capacitación en metrología",
    "Vaisala Service Partner",
  ],
});

export default function ServiciosPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", href: "/" },
          { name: "Servicios", href: "/servicios" },
        ]}
      />
      <WebPageJsonLd
        type="WebPage"
        path="/servicios"
        name="Servicios de metrología, calibración y calificación"
        description="Servicios de calibración acreditada ISO/IEC 17025, calificación de áreas y equipos (DQ/IQ/OQ/PQ), consultoría, capacitación y soporte Vaisala."
        breadcrumb={[
          { name: "Inicio", href: "/" },
          { name: "Servicios", href: "/servicios" },
        ]}
      />
      <ServicesJsonLd />
      <PageHero
        eyebrow="Lo que hacemos"
        title={
          <>
            Servicios de calibración y calificación de{" "}
            <span className="text-accent">extremo a extremo</span>
          </>
        }
        description="Calibración, calificación, consultoría y soporte especializado bajo un mismo sistema de gestión ISO/IEC 17025."
        breadcrumb={[
          { name: "Inicio", href: "/" },
          { name: "Servicios", href: "/servicios" },
        ]}
      />

      <div className="space-y-6 py-10">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-28">
            <Container>
              <div
                className={`grid items-center gap-7 rounded-[2rem] border border-border bg-card/40 p-6 sm:p-7 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div>
                  {/* Ícono AL LADO del título: en bloque aparte le sumaba ~76px
                      de alto a cada tarjeta y obligaba a desplazar para leerla. */}
                  <div data-reveal className="flex items-center gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand ring-1 ring-border">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <h2 className="font-display text-xl font-bold leading-tight sm:text-2xl">
                      <Link href={`/servicios/${s.slug}`} className="hover:text-brand">
                        {s.title}
                      </Link>
                    </h2>
                  </div>
                  <p
                    data-reveal
                    style={{ "--reveal-delay": "0.1s" } as CSSProperties}
                    className="mt-3 text-[0.95rem] leading-relaxed text-muted"
                  >
                    {s.description}
                  </p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {s.bullets.map((b, j) => (
                      <li
                        key={b}
                        data-reveal
                        style={
                          {
                            "--reveal-delay": `${0.16 + j * 0.05}s`,
                          } as CSSProperties
                        }
                        className="flex items-start gap-2.5 rounded-xl border border-border bg-background/60 px-3.5 py-2.5 text-[0.8125rem] leading-snug"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        <span>{highlightBrand(b)}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/servicios/${s.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                  >
                    Conocer {s.title}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>

                {/* Foto del servicio (más compacta, tilt 3D + Ken Burns) */}
                <div
                  data-reveal
                  style={{ "--reveal-delay": "0.1s" } as CSSProperties}
                  className="reveal-photo mx-auto aspect-[4/3] w-full max-w-xs sm:max-w-sm"
                >
                  <PhotoTilt className="h-full">
                    <ScrollSlider
                      label={s.title}
                      simulated={false}
                      images={SERVICE_IMGS[s.slug] ?? DEFAULT_IMGS}
                    />
                  </PhotoTilt>
                </div>
              </div>
            </Container>
          </section>
        ))}
      </div>

      {/* Servicios específicos: los que la gente busca por su nombre. */}
      <section className="py-12">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Servicios especializados
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {especializados.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/servicios/${s.slug}`}
                  className="group flex h-full items-center gap-4 rounded-3xl border border-border bg-card/50 p-6 transition-colors hover:border-brand/50"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand ring-1 ring-border">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{s.name}</span>
                    <span className="mt-1 block text-sm text-muted">{s.short}</span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
