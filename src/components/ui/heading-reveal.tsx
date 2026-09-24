"use client";

import { Fragment, type CSSProperties } from "react";
import { useInView } from "@/lib/use-in-view";
import { cn } from "@/lib/utils";

/**
 * Anima un título al entrar al viewport. Si el contenido es texto plano lo
 * divide en palabras (efecto escalonado); si es JSX hace un reveal del bloque.
 * Usa IntersectionObserver (fiable en móvil).
 *
 * EL ESTADO OCULTO LO PONE EL CSS, NO UN `style` EN LÍNEA. Antes el servidor
 * mandaba `opacity: 0` en cada título y solo se quitaba tras hidratar: si el JS
 * fallaba o el rastreador no lo ejecutaba, TODOS los títulos del sitio quedaban
 * invisibles (y el H1 —que suele ser el LCP— tardaba en pintarse). Ahora el
 * bloque `.js [data-heading-reveal]` de globals.css solo esconde el texto
 * cuando hay JavaScript vivo, y respeta `prefers-reduced-motion`.
 */
export function HeadingReveal({
  children,
  className,
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}) {
  const { ref, inView } = useInView<HTMLHeadingElement>();
  // `data-in` como atributo booleano: presente = visible.
  const shown = inView ? { "data-in": "" } : {};

  if (typeof children === "string") {
    const words = children.split(" ");
    return (
      <Tag ref={ref} data-heading-reveal className={cn(className)} {...shown}>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="inline-block overflow-hidden align-bottom">
              <span
                className="hr-word inline-block"
                style={{ "--hr-delay": `${i * 0.06}s` } as CSSProperties}
              >
                {w}
              </span>
            </span>
            {/* El espacio va FUERA del contenedor con overflow-hidden: dentro,
                el navegador lo recorta y el título se lee «Metrologíaquemide». */}
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      data-heading-reveal
      data-heading-block
      className={cn(className)}
      style={{ "--hr-y": "24px" } as CSSProperties}
      {...shown}
    >
      {children}
    </Tag>
  );
}
