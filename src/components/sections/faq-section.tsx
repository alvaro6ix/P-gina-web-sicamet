"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs, type Faq } from "@/lib/content";
import { highlightBrand } from "@/lib/highlight-brand";
import { Container, SectionHeading } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function FaqSection({
  items = faqs,
  eyebrow = "Preguntas frecuentes",
  title = (
    <>
      Resolvemos tus <span className="text-accent">dudas</span>
    </>
  ),
  className = "py-24",
}: {
  items?: Faq[];
  eyebrow?: string;
  title?: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  /** Corte de la lista: mitad y mitad (con 8 preguntas quedan 4 y 4). */
  const half = Math.ceil(items.length / 2);

  return (
    <section className={className}>
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
        />
        {/* Dos columnas: la lista de 8 preguntas en una sola fila era larguísima.
            Se parte a la mitad y cada mitad conserva su índice real, para que
            el acordeón siga abriendo una sola respuesta a la vez. */}
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-5 lg:grid-cols-2 lg:gap-7">
          {[items.slice(0, half), items.slice(half)].map((col, c) => (
            <Reveal
              key={c}
              className="divide-y divide-border rounded-3xl border border-border bg-card/40"
            >
              {col.map((f, k) => {
                const i = c === 0 ? k : half + k;
                const active = open === i;
                return (
                  <div key={f.q} className="px-6">
                    <h3>
                      <button
                        type="button"
                        id={`faq-boton-${i}`}
                        onClick={() => setOpen(active ? null : i)}
                        aria-expanded={active}
                        aria-controls={`faq-panel-${i}`}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left font-medium"
                      >
                        <span>{highlightBrand(f.q)}</span>
                        <Plus
                          aria-hidden
                          className={`h-5 w-5 shrink-0 text-brand transition-transform duration-300 ${
                            active ? "rotate-45" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    {/* LAS RESPUESTAS VIVEN SIEMPRE EN EL HTML.
                        Antes se montaban y desmontaban con AnimatePresence, así
                        que en el código de la página solo existía la respuesta
                        abierta: Google veía 1 de 8 y ChatGPT o Perplexity, que
                        leen el texto renderizado, se quedaban sin las otras 7.
                        Ahora se ocultan plegando la fila del grid (0fr → 1fr),
                        que anima igual de suave y conserva el texto rastreable.
                        `inert` evita que el contenido plegado reciba foco. */}
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-boton-${i}`}
                      inert={!active}
                      className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                      style={{
                        gridTemplateRows: active ? "1fr" : "0fr",
                        opacity: active ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 text-sm leading-relaxed text-muted">
                          {highlightBrand(f.a)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
