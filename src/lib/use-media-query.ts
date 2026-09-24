"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Suscripción a un media query.
 *
 * Va con `useSyncExternalStore` (y no con useEffect + setState) porque es un
 * estado que vive FUERA de React; hacerlo con efecto dispara un render en
 * cascada y el linter del proyecto lo marca como error.
 *
 * En el servidor devuelve `false`: el primer render asume "no coincide" y se
 * corrige en cuanto hidrata.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
