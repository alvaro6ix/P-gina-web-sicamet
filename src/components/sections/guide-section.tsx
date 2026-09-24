"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  Gauge,
  ShieldCheck,
  Award,
  GraduationCap,
  ArrowRight,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Container, SectionHeading } from "@/components/ui/container";
import { Parallax } from "@/components/ui/parallax";

/** Foto REAL por intención (`public/img`, ver scripts/process-photos.cjs). */
const INTENT_IMG: Record<string, string> = {
  calibrar: "/img/calibracion.webp",
  calificar: "/img/calificacion.webp",
  vaisala: "/img/vaisala.webp",
  capacitacion: "/img/capacitacion.webp",
};

type Cta = {
  label: string;
  href: string;
  external?: boolean;
  primary?: boolean;
};

type Intent = {
  key: string;
  icon: LucideIcon;
  /** Texto corto del botón de selección. */
  pill: string;
  /** Línea de apoyo bajo el botón (da cuerpo a la lista). */
  hint: string;
  /** Encabezado del panel de resultado. */
  headline: string;
  text: string;
  /** Puntos rápidos de lo que incluye. */
  points: string[];
  ctas: Cta[];
};

const intents: Intent[] = [
  {
    key: "calibrar",
    icon: Gauge,
    pill: "Calibrar un equipo",
    hint: "En sitio o en laboratorio",
    headline: "Calibración acreditada ISO/IEC 17025",
    text: "En sitio o en laboratorio, con trazabilidad garantizada y reconocida por ema, a.c. Te entregamos un certificado válido para auditorías.",
    points: [
      "En sitio (sin parar tu operación) o In-Lab",
      "Reconocida por ema, a.c.",
      "Certificado y ajuste incluidos",
    ],
    ctas: [
      { label: "Cotizar calibración", href: "/contacto", primary: true },
      { label: "Ver el servicio", href: "/servicios#calibracion" },
    ],
  },
  {
    key: "calificar",
    icon: ShieldCheck,
    pill: "Calificar un área o equipo",
    hint: "Mapeos y red de frío",
    headline: "Calificación DQ/IQ/OQ/PQ y mapeos",
    text: "Aseguramos tus procesos críticos bajo BPF, ISO 14644 e ISO/IEC 17025: mapeos térmicos, red de frío y áreas limpias.",
    points: [
      "Mapeos térmicos de almacenes y cámaras",
      "Validación de red de frío (OMS / ISPE)",
      "Áreas limpias (ISO 14644)",
    ],
    ctas: [
      { label: "Solicitar calificación", href: "/contacto", primary: true },
      { label: "Ver el servicio", href: "/servicios#calificacion" },
    ],
  },
  {
    key: "vaisala",
    icon: Award,
    pill: "Equipos Vaisala",
    hint: "Soporte oficial de fábrica",
    headline: "Soporte oficial como Service Partner de Vaisala",
    text: "Somos el único partner certificado y avalado por Vaisala en México: garantías, reemplazo de sensores y Care Calibration Service.",
    points: [
      "Garantía y soporte técnico oficial",
      "Reemplazo de sensores",
      "Care Calibration Service (garantía extendida)",
    ],
    ctas: [
      { label: "Solicitar soporte Vaisala", href: "/contacto", primary: true },
      { label: "Conocer el partnership", href: "/servicios#vaisala" },
    ],
  },
  {
    key: "capacitacion",
    icon: GraduationCap,
    pill: "Capacitación o consultoría",
    hint: "En línea, presencial o In-Lab",
    headline: "Consultoría y capacitación en metrología",
    text: "Fortalecemos la cultura metrológica de tu organización: en línea, presencial o In-Lab, con programas a la medida.",
    points: [
      "Metrología industrial e ISO/IEC 17025",
      "Asesoría para acreditación de laboratorios",
      "Programas a la medida",
    ],
    ctas: [
      { label: "Quiero capacitación", href: "/contacto", primary: true },
      { label: "Ver el servicio", href: "/servicios#consultoria" },
    ],
  },
];

/** Panel de resultado, en formato ANCHO: la foto a un lado y el texto al otro,
 *  así aprovecha el ancho en vez de crecer a lo alto. Se pinta dos veces: en
 *  columna (escritorio) y en acordeón bajo la opción elegida (móvil). */
function IntentPanel({ intent }: { intent: Intent }) {
  const Glyph = intent.icon;
  return (
    <div
      data-reveal
      style={{ "--reveal-delay": "0.1s" } as CSSProperties}
      className="surface relative h-full overflow-hidden rounded-[1.75rem] p-4 sm:p-5"
    >
      <Parallax
        ariaHidden
        speed={26}
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/15 blur-[80px]"
      />
      {/* key fuerza la animación de entrada al cambiar de opción */}
      <div
        key={intent.key}
        className="guide-panel relative grid h-full gap-4 sm:grid-cols-[0.85fr_1.15fr] sm:items-stretch sm:gap-5"
      >
        {/* Foto real del laboratorio, con Ken Burns (zoom lento) */}
        <div className="relative aspect-[16/8] min-h-[150px] overflow-hidden rounded-2xl border border-border bg-card-soft sm:aspect-auto">
          <div
            className="kenburns absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${INTENT_IMG[intent.key] ?? INTENT_IMG.calibrar})`,
            }}
            aria-hidden
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent"
            aria-hidden
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-white drop-shadow">
            <Glyph className="h-4 w-4" /> {intent.pill}
          </span>
        </div>

        <div className="flex min-w-0 flex-col">
          <h3 className="font-display text-lg font-bold leading-snug tracking-tight sm:text-xl">
            {intent.headline}
          </h3>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
            {intent.text}
          </p>

          <ul className="mt-3 grid gap-1.5 text-[0.85rem]">
            {intent.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-2.5 pt-4">
            {intent.ctas.map((c) =>
              c.external ? (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ctaClass(c.primary)}
                >
                  {c.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  key={c.label}
                  href={c.href}
                  className={ctaClass(c.primary)}
                >
                  {c.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function GuideSection() {
  const [active, setActive] = useState(0);
  const intent = intents[active];

  return (
    <section id="guia" className="relative py-20">
      <Container>
        <SectionHeading
          eyebrow="Empieza aquí"
          title={
            <>
              ¿Qué necesitas <span className="text-accent">hoy</span>?
            </>
          }
          description="Elige una opción y te llevamos directo a la solución correcta. En segundos."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.62fr_1.38fr] lg:items-stretch lg:gap-7">
          {/* Selector de intención */}
          <div className="flex flex-col justify-center gap-3">
            {intents.map((it, i) => {
              const ItIcon = it.icon;
              const selected = i === active;
              return (
                <Fragment key={it.key}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={selected}
                    data-reveal
                    style={
                      { "--reveal-delay": `${i * 0.06}s` } as CSSProperties
                    }
                    className={[
                      "group flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300",
                      selected
                        ? "border-accent/60 bg-accent-soft/60 shadow-lg shadow-accent/10"
                        : "border-border bg-card/50 hover:-translate-y-0.5 hover:border-accent/40",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors",
                        selected
                          ? "bg-accent-fill text-white ring-accent-fill"
                          : "bg-brand-soft text-brand ring-border group-hover:text-accent-ink",
                      ].join(" ")}
                    >
                      <ItIcon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.9rem] font-medium leading-tight">
                        {it.pill}
                      </span>
                      <span className="mt-0.5 block text-[0.7rem] leading-snug text-muted">
                        {it.hint}
                      </span>
                    </span>
                    <ArrowRight
                      className={[
                        "h-4 w-4 shrink-0 transition-all duration-300",
                        selected
                          ? "translate-x-0 text-accent-ink opacity-100"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                      ].join(" ")}
                    />
                  </button>

                  {/* Móvil/tablet: el resultado se abre AQUÍ, pegado a la opción
                      elegida. Antes vivía solo al final de la lista y el cliente
                      hacía clic sin ver que algo cambiaba. */}
                  {selected && (
                    <div className="lg:hidden">
                      <IntentPanel intent={it} />
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>

          {/* Escritorio: el resultado vive en su propia columna, a la derecha. */}
          <div className="hidden lg:block">
            <IntentPanel intent={intent} />
          </div>
        </div>
      </Container>
    </section>
  );
}

function ctaClass(primary?: boolean) {
  return [
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.8125rem] font-semibold transition-all duration-300",
    primary
      ? "bg-accent-fill text-white hover:brightness-110 hover:shadow-lg hover:shadow-accent/25"
      : "border border-border bg-card/60 text-foreground hover:border-accent/50 hover:text-accent-ink",
  ].join(" ");
}
