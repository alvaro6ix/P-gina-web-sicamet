/**
 * Fondo atmosférico global (aura), distinto por tema:
 *
 *   · Modo claro  → BLANCO liso (sin capas; Álvaro descartó "Ocean Pearl")
 *   · Modo oscuro → "Cobalt Dream" (4 capas screen sobre base azul marino)
 *
 * ARQUITECTURA (importante, no romper):
 *  - El color base va en el <body> (`--background` en globals.css), NUNCA en
 *    este contenedor: las capas se componen contra lo que tienen DETRÁS.
 *  - El contenedor NO debe crear contexto de apilamiento (sin z-index, sin
 *    transform/filter/opacity propios); si lo creara, el blend se aislaría y
 *    el degradado se vería lavado o negro.
 *  - Por eso el contenido del sitio se eleva con `relative z-[1]` (ver
 *    `layout.tsx`), no bajando este fondo con z-index negativo.
 *  - El hero de inicio (slideshow/video) pinta encima por estar dentro del
 *    contenido: este fondo no lo toca.
 *
 * Los estilos viven en `globals.css` (bloque "AURA BACKGROUND"): ahí están los
 * degradados, el blur por breakpoint y el alternado de capas según el tema.
 */
export function AuraBackground() {
  return (
    <div className="aura-bg" aria-hidden="true">
      {/* --- Modo oscuro: Cobalt Dream --- */}
      <div className="aura-layer aura-layer--dark aura-dark-1" />
      <div className="aura-layer aura-layer--dark aura-dark-2" />
      <div className="aura-layer aura-layer--dark aura-dark-3" />
      <div className="aura-layer aura-layer--dark aura-dark-4" />
    </div>
  );
}
