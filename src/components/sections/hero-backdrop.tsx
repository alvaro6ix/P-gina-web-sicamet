"use client";

import { useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Fondo del hero: los cuatro videos de `public/videos` rotando con crossfade,
 * detrás del contenido. Lleva un velo + blur para que el texto y el dial sigan
 * perfectamente legibles (no afecta a ningún componente del hero).
 *
 * CARGA — los cuatro clips suman decenas de MB, así que el orden importa:
 *   · Solo el primero se precarga (`preload="auto"`).
 *   · Los demás entran con `preload="none"` y se piden JUSTO ANTES de su turno.
 *     Antes se pedía el siguiente en el primer render, o sea que la portada
 *     descargaba dos videos competiendo con el texto y el CSS por el ancho de
 *     banda. Ahora el segundo no se toca hasta que el primero lleva
 *     `PREFETCH_MS` en pantalla.
 *   · `poster` deja algo pintado mientras el video decodifica, en vez de un
 *     rectángulo vacío.
 *
 * FUERA DE PANTALLA — el hero ocupa la primera pantalla y nada más, pero los
 * cuatro <video> seguían montados, decodificando y componiendo aunque el
 * usuario estuviera leyendo el footer. Cuatro capas de video a pantalla
 * completa (más el `backdrop-blur` del velo, que recompone en CADA frame del
 * video) dejaban al navegador sin frames libres: Lenis mueve el scroll desde
 * `requestAnimationFrame`, así que sin frames la página literalmente deja de
 * bajar aunque la rueda sí registre.
 *
 * Por eso, cuando el hero sale del viewport: se pausa todo, se para la
 * rotación, se cancela la descarga diferida y el contenedor pasa a
 * `display:none` — eso sí suelta las capas del compositor; con `opacity:0` o
 * `visibility:hidden` se seguirían componiendo. No hay cambio visual porque
 * para entonces el hero ya no se ve, y al volver se retoma donde iba.
 *
 * `prefers-reduced-motion`: no rota ni reproduce; deja el póster fijo.
 */
const SRCS = [
  "/videos/inicio.mp4",
  "/videos/inicio2.mp4",
  "/videos/inicio3.mp4",
  "/videos/inicio4.mp4",
];

/** Imagen que se ve mientras el video carga (ya está optimizada en WebP). */
const POSTER = "/img/laboratorio2.webp";

/** Cuánto dura cada clip en pantalla antes de fundir al siguiente. */
const SHOT_MS = 9000;
/** Cuánto se espera antes de pedir el clip siguiente (≈ 2/3 del turno). */
const PREFETCH_MS = 6000;

export function HeroBackdrop() {
  const [i, setI] = useState(0);
  const reduced = usePrefersReducedMotion();
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const box = useRef<HTMLDivElement>(null);

  // Arranca en `true`: el hero está sobre el pliegue y el observer no ha
  // corrido todavía en el primer pintado. Empezar en `false` haría parpadear
  // el fondo en cada carga.
  const [onScreen, setOnScreen] = useState(true);

  /* ---- ¿sigue el hero a la vista? ---- */
  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => setOnScreen(e.isIntersecting),
      // Sin umbral y con margen: se suelta en cuanto sale de verdad, y se
      // recupera un poco antes de volver a entrar para que no se note.
      { threshold: 0, rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* ---- rotación (solo mientras se ve) ---- */
  useEffect(() => {
    if (reduced || !onScreen) return;
    const id = window.setInterval(
      () => setI((p) => (p + 1) % SRCS.length),
      SHOT_MS,
    );
    return () => window.clearInterval(id);
  }, [reduced, onScreen]);

  /* ---- reproduce el activo y pausa el resto ---- */
  useEffect(() => {
    if (reduced || !onScreen) {
      // El atributo `autoPlay` ya arrancó el primer clip antes de que supiéramos
      // la preferencia (en el servidor no hay matchMedia). Se pausa aquí: si
      // alguien pidió menos movimiento —o si el hero ya no se ve— un video en
      // bucle a pantalla completa es exactamente lo que no hace falta.
      vids.current.forEach((v) => v?.pause());
      return;
    }
    vids.current.forEach((v, k) => {
      if (!v) return;
      if (k === i) {
        v.play().catch(() => {
          /* autoplay bloqueado: se queda en el póster, sin romper nada */
        });
      } else {
        v.pause();
      }
    });
  }, [i, reduced, onScreen]);

  /* ---- descarga diferida del clip siguiente (solo mientras se ve) ---- */
  useEffect(() => {
    if (reduced || !onScreen) return;
    const id = window.setTimeout(() => {
      const next = vids.current[(i + 1) % SRCS.length];
      if (next && next.preload !== "auto") {
        next.preload = "auto";
        next.load();
      }
    }, PREFETCH_MS);
    return () => window.clearTimeout(id);
  }, [i, reduced, onScreen]);

  return (
    <div
      ref={box}
      className="absolute inset-0 overflow-hidden"
      aria-hidden
      // El observer vigila ESTE nodo, así que no puede ser él quien
      // desaparezca: se oculta el contenido de dentro.
    >
      <div className="absolute inset-0" style={{ display: onScreen ? undefined : "none" }}>
        {SRCS.map((src, idx) => (
          <video
            key={src}
            ref={(el) => {
              vids.current[idx] = el;
            }}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-in-out"
            style={{ opacity: idx === i ? 1 : 0 }}
            src={src}
            poster={idx === 0 ? POSTER : undefined}
            muted
            loop
            playsInline
            autoPlay={idx === 0}
            preload={idx === 0 ? "auto" : "none"}
            tabIndex={-1}
            disablePictureInPicture
          />
        ))}
        {/* velo de legibilidad: más cubierto a la izquierda (texto), más
            transparente a la derecha para que el video se vea. SIN
            backdrop-blur: sobre un video re-desenfoca la pantalla entera en
            cada frame, y 1px ni se notaba. */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/55 to-background/30" />
      </div>
    </div>
  );
}
