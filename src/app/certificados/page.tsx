import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import type { CSSProperties } from "react";
import {
  LogIn,
  Search,
  Package,
  BellRing,
  FolderTree,
  Smartphone,
  FileCode2,
  CheckCircle2,
} from "lucide-react";
import { certificatesPortal } from "@/lib/content";
import { highlightBrand } from "@/lib/highlight-brand";
import { PageHero } from "@/components/layout/page-hero";
import { Container, SectionHeading } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Certificate } from "@/components/metrology/instruments";
import { FancyButton } from "@/components/ui/fancy-button";
import { PortalVideo } from "@/components/sections/portal-video";
import {
  BreadcrumbJsonLd,
  CertificatesPortalJsonLd,
  WebPageJsonLd,
} from "@/components/seo/json-ld";

const DESCRIPTION =
  "Consulta y descarga tus certificados de calibración SICAMET en línea: descarga por lotes en ZIP, PDF y XML, alertas de vigencia y filtros por Orden de Servicio, magnitud y razón social.";

export const metadata: Metadata = pageMetadata({
  title: "Portal de Certificados",
  description: DESCRIPTION,
  path: "/certificados",
  keywords: [
    "certificado de calibración",
    "descargar certificado",
    "portal de clientes SICAMET",
    "certificados por vencer",
    "descarga masiva de certificados",
  ],
});

/** El recorrido real: entrar, encontrar, bajar. Nada más. */
const steps = [
  {
    icon: LogIn,
    title: "Entra",
    text: "Con tu Razón Social y tu Código SICAMET, personal e intransferible. El código se renueva cada cierto tiempo por seguridad y el portal te avisa cuándo toca.",
  },
  {
    icon: Search,
    title: "Encuentra",
    text: "Todo llega agrupado por Orden de Servicio. Busca dentro del portal, filtra por magnitud o por razón social y despliega solo lo que te interesa.",
  },
  {
    icon: Package,
    title: "Descarga",
    text: "Marca los certificados que quieras —o una Orden completa— y bájalos en un ZIP con su PDF y su XML. La lista que ves también se exporta a Excel.",
  },
];

/**
 * Capacidades agrupadas por lo que le resuelven al cliente.
 *
 * VIGENCIAS VA PRIMERO a propósito: es el único bloque que genera negocio
 * —le recuerda al cliente que le toca recalibrar—, así que no puede quedar
 * al final de una lista plana, como estaba antes.
 */
const groups = [
  {
    icon: BellRing,
    title: "Vigencias",
    accent: "bg-gold/12 text-gold-ink",
    items: [
      "Alertas de los certificados por vencer y de los que ya vencieron.",
      "La fecha de vigencia de cada certificado, siempre a la vista.",
      "Sabes qué te toca recalibrar sin revisar expediente por expediente.",
    ],
  },
  {
    icon: Package,
    title: "Descargas",
    accent: "bg-brand-soft text-brand",
    items: [
      "Todo en un ZIP: tus certificados disponibles, o una Orden de Servicio completa.",
      "Descarga selectiva: marca solo los que necesitas y bájalos juntos.",
      "PDF y XML de cada certificado, nombrados con su número — listos para tus sistemas.",
      "Exporta a Excel la lista que estás viendo, con los filtros aplicados.",
    ],
  },
  {
    icon: FolderTree,
    title: "Organización",
    accent: "bg-brand-soft text-brand",
    items: [
      "Agrupado por Orden de Servicio, con desplegar y colapsar todas.",
      "Buscador dentro del portal.",
      "Filtro por magnitud: presión, temperatura, masa, eléctrica…",
      "Filtro por razón social, si manejas varias empresas o sedes.",
    ],
  },
  {
    icon: Smartphone,
    title: "En tu día a día",
    accent: "bg-gold/12 text-gold-ink",
    items: [
      "Se instala como app en tu celular o tablet, como cualquier aplicación.",
      "Contacto directo por WhatsApp desde el portal.",
      "Novedades y guía rápida integradas: avisos del laboratorio y cómo usarlo.",
      "Estatus en tiempo real: disponibles, en proceso y pendientes de pago.",
    ],
  },
];

const metrics = [
  { label: "Alertas de vigencia", icon: BellRing, c: "text-gold-ink" },
  { label: "Descarga en ZIP", icon: Package, c: "text-brand" },
  { label: "PDF y XML", icon: FileCode2, c: "text-brand" },
  { label: "Se instala como app", icon: Smartphone, c: "text-gold-ink" },
];

export default function CertificadosPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", href: "/" },
          { name: "Certificados", href: "/certificados" },
        ]}
      />
      <WebPageJsonLd
        type="WebPage"
        path="/certificados"
        name="Portal de certificados de calibración"
        description={DESCRIPTION}
        breadcrumb={[
          { name: "Inicio", href: "/" },
          { name: "Certificados", href: "/certificados" },
        ]}
      />
      <CertificatesPortalJsonLd />
      <PageHero
        eyebrow="Portal de clientes"
        title={
          <>
            Tu Portal de <span className="text-accent">Certificados</span>
          </>
        }
        description="Consulta, organiza y descarga tus certificados de calibración desde un solo lugar — y entérate de los que están por vencer antes de que te alcancen."
        breadcrumb={[
          { name: "Inicio", href: "/" },
          { name: "Certificados", href: "/certificados" },
        ]}
      />

      {/* Recorrido en video del portal (sin audio) */}
      <section className="pb-10 pt-4">
        <Container>
          <SectionHeading
            eyebrow="Míralo en 50 segundos"
            title={
              <>
                Así se ve <span className="text-accent">tu portal</span>
              </>
            }
          />
          <div className="mx-auto mt-10 max-w-5xl">
            <PortalVideo />
          </div>
        </Container>
      </section>

      {/* Intro + CTA */}
      <section className="py-10">
        <Container>
          <div className="surface grid items-center gap-8 rounded-3xl p-6 sm:rounded-[2.5rem] sm:p-12 lg:grid-cols-2 lg:gap-10">
            <div>
              <h2 data-reveal className="font-display text-2xl font-bold sm:text-3xl">
                Control total de tu información
              </h2>
              <p
                data-reveal
                style={{ "--reveal-delay": "0.08s" } as CSSProperties}
                className="mt-4 leading-relaxed text-muted"
              >
                Pensado para quien maneja volumen: todo agrupado por Orden de
                Servicio, con buscador, filtros y descarga por lotes. Monitorea
                el estatus en tiempo real, baja lo que necesites de una sola vez
                y ten a la vista los certificados que están por vencer.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {metrics.map((m, i) => (
                  <div
                    key={m.label}
                    data-reveal
                    style={{ "--reveal-delay": `${0.15 + i * 0.08}s` } as CSSProperties}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-card-soft px-4 py-3"
                  >
                    <m.icon className={`h-5 w-5 shrink-0 ${m.c}`} />
                    <span className="text-sm font-medium">{m.label}</span>
                  </div>
                ))}
              </div>
              <div
                data-reveal
                style={{ "--reveal-delay": "0.5s" } as CSSProperties}
                className="mt-8"
              >
                <FancyButton
                  href={certificatesPortal.url}
                  external
                  label="Entrar al portal"
                  labelHover="Acceder"
                />
              </div>
              <p className="mt-3 font-mono text-xs text-muted">
                {certificatesPortal.domain}
              </p>
            </div>

            <div
              data-reveal
              style={{ "--reveal-delay": "0.12s" } as CSSProperties}
              className="mx-auto h-80 w-56 sm:h-[30rem] sm:w-80"
            >
              <Certificate />
            </div>
          </div>
        </Container>
      </section>

      {/* Pasos */}
      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Cómo funciona" title="Tu portal en 3 pasos" />
          <Reveal stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="surface rounded-3xl p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {highlightBrand(s.text)}
                </p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Capacidades agrupadas */}
      <section className="pb-20">
        <Container>
          <SectionHeading
            eyebrow="Todo lo que puedes hacer"
            title={
              <>
                Menos clics, <span className="text-accent">menos correos</span>
              </>
            }
          />
          <Reveal stagger className="mt-12 grid gap-5 md:grid-cols-2">
            {groups.map((g) => (
              <div key={g.title} className="surface rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${g.accent}`}
                  >
                    <g.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold">
                    {g.title}
                  </h3>
                </div>
                <ul className="mt-5 grid gap-2.5">
                  {g.items.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span className="leading-relaxed text-muted">
                        {highlightBrand(t)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>
    </>
  );
}
