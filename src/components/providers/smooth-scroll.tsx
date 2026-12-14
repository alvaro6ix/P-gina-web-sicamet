"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
// CSS oficial de Lenis: pone `html.lenis { height: auto }`. Sin él, el <html>
// (que lleva h-full) mide siempre lo mismo que la ventana, el ResizeObserver
// de Lenis nunca se dispara y el tope de scroll se queda con la altura de la
// PRIMERA página visitada → la rueda se "atora" y solo sirve la barra.
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** Activa el scroll suave global con Lenis y lo sincroniza con GSAP ScrollTrigger. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Al cambiar de ruta: volver SIEMPRE al inicio de la página.
  useEffect(() => {
    if (lenisRef.current) {
      // re-mide la nueva página antes de mover el scroll
      lenisRef.current.resize();
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    // refresca ScrollTrigger para recalcular posiciones de la nueva página
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return <>{children}</>;
}
