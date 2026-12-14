"use client";

import { useEffect, useRef, useState } from "react";
import { Lock, Pause, Play } from "lucide-react";
import { certificatesPortal } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Teaser del Portal de Certificados en /certificados, dentro de una ventana de
 * navegador. Sin audio (las versiones web se exportaron sin pista de sonido).
 *
 *  - Corre en silencio y en bucle mientras se ve; se pausa al salir de vista o
 *    al cambiar de pestaña, y se retoma al volver (salvo que el usuario lo
 *    haya pausado a mano).
 *  - Capítulos debajo: marcan dónde va el video y permiten saltar a cada uno.
 *  - Botón de pausa siempre visible (WCAG 2.2.2: movimiento de más de 5 s).
 *  - prefers-reduced-motion: no arranca solo.
 */
const CHAPTERS = [
  { n: "01", label: "Acceso seguro", t: 7.5 },
  { n: "02", label: "Guía interactiva", t: 13 },
  { n: "03", label: "Estatus en vivo", t: 17 },
  { n: "04", label: "Sedes y terceros", t: 21.5 },
  { n: "05", label: "Buscador y filtros", t: 25.5 },
  { n: "06", label: "PDF y XML", t: 29.5 },
  { n: "07", label: "Descarga masiva", t: 34 },
  { n: "08", label: "Perfil y app", t: 39 },
];
/** Donde termina el último capítulo (después viene el cierre con el logo). */
const END = 44;

export function PortalVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useRef(false);
  const userPaused = useRef(false);
  const reduced = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    const resume = () => {
      if (inView.current && !document.hidden && !userPaused.current && !reduced) {
        v.play().catch(() => {});
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        if (e.isIntersecting) resume();
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);

    const onVisibility = () => {
      if (document.hidden) v.pause();
      else resume();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      v.pause();
    };
  }, [reduced]);

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const jump = (t: number) => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = t;
    setTime(t);
    userPaused.current = false;
    v.play().catch(() => {});
  };

  // Capítulo activo = el último cuyo inicio ya pasó (antes del 01: ninguno).
  let active = -1;
  CHAPTERS.forEach((c, i) => {
    if (time >= c.t && time < END) active = i;
  });

  return (
    <div>
      {/* Halo verde detrás de la ventana (degradado, sin filter: blur) */}
      <div className="relative">
        <div
          className="pointer-events-none absolute -inset-x-10 -inset-y-12 -z-10 bg-[radial-gradient(ellipse_55%_50%_at_50%_45%,rgba(16,185,129,0.22),transparent_70%)]"
          aria-hidden
        />

        {/* Ventana de navegador */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1110] shadow-2xl shadow-black/40 ring-1 ring-black/5 sm:rounded-[1.75rem]">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
            <div className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </div>
            <div className="mx-auto flex min-w-0 items-center gap-2 rounded-full bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] text-white/60 sm:text-xs">
              <Lock className="h-3 w-3 shrink-0 text-emerald-400" />
              <span className="truncate">{certificatesPortal.domain}</span>
            </div>
            <span className="hidden items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/40 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Recorrido
            </span>
          </div>

          <div className="relative">
            <video
              ref={ref}
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              disableRemotePlayback
              onContextMenu={(e) => e.preventDefault()}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              poster="/videos/portal-certificados-poster.webp"
              aria-label="Recorrido en video del Portal de Certificados SICAMET"
              className="block aspect-video w-full"
            >
              <source src="/videos/portal-certificados.webm" type="video/webm" />
              <source src="/videos/portal-certificados.mp4" type="video/mp4" />
            </video>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pausar recorrido" : "Reproducir recorrido"}
              className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white ring-1 ring-white/15 transition-colors hover:bg-black/75 sm:bottom-4 sm:right-4"
            >
              {playing ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Capítulos: tira deslizable en móvil, rejilla 4×2 desde sm */}
      <ol className="mt-5 flex snap-x gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0">
        {CHAPTERS.map((c, i) => {
          const on = i === active;
          const next = CHAPTERS[i + 1]?.t ?? END;
          const pct = on ? Math.min(100, ((time - c.t) / (next - c.t)) * 100) : 0;
          return (
            <li key={c.n} className="shrink-0 basis-40 snap-start sm:basis-auto">
              <button
                type="button"
                onClick={() => jump(c.t)}
                aria-current={on ? "step" : undefined}
                className={`relative w-full overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  on
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-border bg-card/50 hover:border-emerald-500/30"
                }`}
              >
                <span
                  className={`font-mono text-[10px] ${on ? "text-emerald-500" : "text-muted"}`}
                >
                  {c.n}
                </span>
                <span className="mt-0.5 block text-xs font-medium sm:text-sm">
                  {c.label}
                </span>
                <span
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-emerald-500 transition-transform duration-300 ease-linear"
                  style={{ transform: `scaleX(${pct / 100})` }}
                  aria-hidden
                />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
