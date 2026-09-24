"use client";

import { useMediaQuery } from "./use-media-query";

/**
 * ¿El sistema pide menos movimiento? Reacciona también si el usuario cambia el
 * ajuste con la página abierta.
 */
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
