declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Envía un evento a GA4. Si no hay analítica configurada, no hace nada. */
export function track(name: string, params: Record<string, string> = {}) {
  if (typeof window !== "undefined") window.gtag?.("event", name, params);
}
