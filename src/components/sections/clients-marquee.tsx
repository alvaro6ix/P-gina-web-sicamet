import type { CSSProperties } from "react";
import Image from "next/image";
import { clients } from "@/lib/content";
import { Container } from "@/components/ui/container";

/**
 * Carrusel infinito de logos de clientes. Cada logo va recortado sin fondo
 * (PNG/WebP con transparencia) y conserva SIEMPRE su color de marca: nada de
 * grayscale, que en logos con letras contorneadas —Barcel, Bimbo— los convierte
 * en manchas ilegibles.
 *
 * Cada marca tiene dos archivos: el original y una variante `-dark` con los
 * tonos oscuros aclarados, porque los logos navy o negros (Rayere, Silodisa,
 * Bayer, Aerobal) desaparecen sobre el fondo azul marino del modo oscuro.
 * El intercambio se hace con `dark:hidden` / `hidden dark:block`, igual que en
 * el logo de SICAMET.
 *
 * La caja fija (`cm-slot`) da a todas las marcas el mismo espacio, y `--cm-scale`
 * (ver `clients` en content.ts) ajusta la altura de cada logo para igualar su
 * peso visual: sin eso, un logo apaisado como Rayere aplasta a uno compacto
 * como el círculo de Bayer.
 */
export function ClientsMarquee() {
  const row = [...clients, ...clients];
  return (
    <section className="py-14">
      <Container>
        <p className="text-center text-xs font-medium uppercase tracking-[0.3em] text-muted">
          Empresas que confían en nosotros
        </p>
      </Container>
      <div className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="cm-track animate-marquee flex w-max items-center gap-12 group-hover:[animation-play-state:paused] sm:gap-16">
          {row.map((c, i) => (
            <div
              key={`${c.slug}-${i}`}
              className="cm-item cm-slot"
              style={{ "--cm-scale": c.scale } as CSSProperties}
            >
              <Image
                src={`/img/clientes/${c.slug}.webp`}
                alt={c.name}
                width={c.width}
                height={c.height}
                quality={95}
                loading="lazy"
                aria-hidden={i >= clients.length}
                className="block dark:hidden"
              />
              <Image
                src={`/img/clientes/${c.slug}-dark.webp`}
                alt={c.name}
                width={c.width}
                height={c.height}
                quality={95}
                loading="lazy"
                aria-hidden={i >= clients.length}
                className="hidden dark:block"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
