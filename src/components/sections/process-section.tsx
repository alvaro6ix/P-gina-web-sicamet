"use client";

import { useState, type CSSProperties } from "react";
import {
  Search,
  ClipboardList,
  Gauge,
  FileCheck2,
  type LucideIcon,
} from "lucide-react";
import { processSteps } from "@/lib/content";
import { Container, SectionHeading } from "@/components/ui/container";

const ICONS: Record<string, LucideIcon> = {
  Search,
  ClipboardList,
  Gauge,
  FileCheck2,
};

export function ProcessSection() {
  const [active, setActive] = useState(0);

  return (
    // id="proceso": el JSON-LD HowTo apunta cada paso a esta ancla.
    <section id="proceso" className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title={
            <>
              Un proceso <span className="text-accent">claro y trazable</span>
            </>
          }
          description="Metodología probada que asegura cumplimiento normativo y confianza en cada medición. Pasa el cursor por cada etapa."
        />

        {/* Flujo de nodos. Es un selector de un solo valor: `tablist` le dice al
            lector de pantalla que las cuatro etapas son opciones excluyentes y
            que el detalle de abajo es el panel de la elegida. */}
        <div className="mt-14">
          <div
            role="tablist"
            aria-label="Etapas del servicio"
            className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center"
          >
            {processSteps.map((s, i) => {
              const isActive = i === active;
              const Icon = ICONS[s.icon] ?? Search;
              return (
                <div
                  key={s.n}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 0.1}s` } as CSSProperties}
                  className="flex flex-col items-stretch lg:flex-1 lg:flex-row lg:items-center"
                >
                  <button
                    type="button"
                    role="tab"
                    id={`etapa-tab-${i}`}
                    aria-selected={isActive}
                    aria-controls="etapa-panel"
                    tabIndex={isActive ? 0 : -1}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => {
                      // Flechas para moverse entre etapas, como manda el patrón
                      // de pestañas: con Tab se entra y se sale del grupo.
                      const last = processSteps.length - 1;
                      let next: number | null = null;
                      if (e.key === "ArrowRight" || e.key === "ArrowDown")
                        next = i === last ? 0 : i + 1;
                      if (e.key === "ArrowLeft" || e.key === "ArrowUp")
                        next = i === 0 ? last : i - 1;
                      if (e.key === "Home") next = 0;
                      if (e.key === "End") next = last;
                      if (next === null) return;
                      e.preventDefault();
                      setActive(next);
                      document.getElementById(`etapa-tab-${next}`)?.focus();
                    }}
                    className={`group relative flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-brand bg-brand text-white shadow-lg shadow-brand/20"
                        : "surface hover:border-brand/40"
                    }`}
                  >
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-white/15 text-white"
                          : "bg-brand-soft text-brand"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span
                        className={`block font-mono text-xs ${
                          isActive ? "text-gold" : "text-muted"
                        }`}
                      >
                        {s.n}
                      </span>
                      <span className="block font-display text-sm font-semibold">
                        {s.title}
                      </span>
                    </span>
                  </button>

                  {/* conector animado */}
                  {i < processSteps.length - 1 && (
                    <div className="flex items-center justify-center py-1 lg:px-1 lg:py-0">
                      <svg
                        viewBox="0 0 60 24"
                        className="h-5 w-10 rotate-90 lg:rotate-0"
                        fill="none"
                        aria-hidden
                      >
                        <line
                          x1="2"
                          y1="12"
                          x2="46"
                          y2="12"
                          stroke="var(--brand)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeDasharray="5 7"
                          style={{ animation: "flow-dash 0.8s linear infinite" }}
                        />
                        <path
                          d="M44 6 l9 6 l-9 6"
                          stroke="var(--gold)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Detalle de la etapa activa */}
          <div
            id="etapa-panel"
            role="tabpanel"
            aria-labelledby={`etapa-tab-${active}`}
            tabIndex={0}
            data-reveal
            style={{ "--reveal-delay": "0.4s" } as CSSProperties}
            className="surface mt-6 overflow-hidden rounded-3xl p-7"
          >
            <div className="flex items-start gap-4">
              <span
                className="font-display text-5xl font-bold text-brand/25"
                aria-hidden
              >
                {processSteps[active].n}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold">
                  {processSteps[active].title}
                </h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted">
                  {processSteps[active].text}
                </p>
              </div>
            </div>
            {/* barra de progreso */}
            <div
              className="mt-5 h-1 w-full overflow-hidden rounded-full bg-border"
              aria-hidden
            >
              <div
                className="h-full rounded-full bg-brand transition-all duration-500"
                style={{
                  width: `${((active + 1) / processSteps.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
