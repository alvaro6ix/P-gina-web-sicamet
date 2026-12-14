"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Container } from "@/components/ui/container";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Sección "Nuestra historia" de /nosotros: el video ocupa todo el ancho como
 * FONDO (silencio + bucle) y un botón lo reproduce completo con sonido.
 *
 *  - Modo fondo: `object-cover`, velo y título encima.
 *  - Modo historia: arranca desde 0 con sonido y pasa a `object-contain` para
 *    que el cuadro (y los subtítulos quemados) se vean completos.
 *  - Sin controles nativos → sin descarga, velocidad, PiP ni "enviar a".
 *  - Se PAUSA al salir de vista, al cambiar de pestaña/app o al navegar a
 *    otra página; en modo fondo se retoma al volver.
 *  - preload="none": no se baja nada hasta que la sección se acerca.
 */
export function StoryVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useRef(false);
  const reduced = usePrefersReducedMotion();
  const [story, setStory] = useState(false); // con sonido, desde el inicio
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    const resume = () => {
      // En modo fondo se reanuda solo; con reduced-motion nunca arranca solo.
      if (inView.current && !document.hidden && v.muted && !reduced) {
        v.play().catch(() => {});
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        if (e.isIntersecting) resume();
        else v.pause();
      },
      { threshold: 0.35 },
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
      // Un <video> desmontado puede seguir sonando hasta que lo recolecten.
      v.pause();
    };
  }, [reduced]);

  const watchStory = () => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = 0;
    v.muted = false;
    v.loop = false;
    setMuted(false);
    setStory(true);
    v.play().catch(() => {});
  };

  const backToBackground = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.loop = true;
    setMuted(true);
    setStory(false);
    if (!reduced) v.play().catch(() => {});
  };

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const toggleMute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section
      aria-label="Nuestra historia"
      className="relative isolate h-[80svh] min-h-[440px] w-full overflow-hidden bg-black lg:h-[88svh]"
    >
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        onContextMenu={(e) => e.preventDefault()}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={backToBackground}
        poster="/videos/historia-sicamet-poster.webp"
        className={`absolute inset-0 h-full w-full ${
          story ? "object-contain" : "object-cover"
        }`}
      >
        {/* AV1 primero: un tercio del peso con casi la misma calidad. Los
            equipos que no lo reproducen (iPhone anteriores al 15 Pro) saltan
            solos al H.264 gracias a `codecs`. Ver scripts/process-videos.cjs */}
        <source
          src="/videos/historia-sicamet-movil-av1.mp4"
          type='video/mp4; codecs="av01.0.05M.08, mp4a.40.2"'
          media="(max-width: 767px)"
        />
        <source
          src="/videos/historia-sicamet-movil.mp4"
          type="video/mp4"
          media="(max-width: 767px)"
        />
        <source
          src="/videos/historia-sicamet-av1.mp4"
          type='video/mp4; codecs="av01.0.08M.08, mp4a.40.2"'
        />
        <source src="/videos/historia-sicamet.mp4" type="video/mp4" />
      </video>

      {/* Velo + título (solo en modo fondo) */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10 transition-opacity duration-700 ${
          story ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {/* Centrado en vertical: abajo chocaría con los subtítulos quemados */}
        <Container className="flex h-full flex-col justify-center">
          <h2 className="max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            La medida de todas las cosas
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-white/75 sm:text-base">
            Desde que medir era una aproximación hasta las constantes de la
            física: así entendemos la metrología en SICAMET.
          </p>
          <button
            type="button"
            onClick={watchStory}
            tabIndex={story ? -1 : 0}
            className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-lg transition-transform hover:scale-[1.03]"
          >
            <Play className="h-4 w-4 fill-current" />
            Reproducir
          </button>
        </Container>
      </div>

      {/* Controles mínimos del modo historia */}
      {story && (
        // Abajo al centro: en las esquinas quedan los botones flotantes
        // de WhatsApp y del chatbot.
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-6">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pausar video" : "Reproducir video"}
            className="grid h-11 w-11 place-items-center rounded-full bg-black/60 text-white ring-1 ring-white/20 backdrop-blur hover:bg-black/80"
          >
            {playing ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="h-5 w-5 fill-current" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Activar sonido" : "Silenciar"}
            className="grid h-11 w-11 place-items-center rounded-full bg-black/60 text-white ring-1 ring-white/20 backdrop-blur hover:bg-black/80"
          >
            {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={backToBackground}
            className="rounded-full bg-black/60 px-4 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur hover:bg-black/80"
          >
            Cerrar
          </button>
        </div>
      )}
    </section>
  );
}
