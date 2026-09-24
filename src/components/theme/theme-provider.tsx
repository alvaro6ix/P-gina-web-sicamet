"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  /** Cambia el tema con reveal circular desde la esquina superior izquierda. */
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Script inyectado antes de la hidratación para evitar el "flash" de tema. */
export const themeInitScript = `
(function() {
  // Marca que hay JavaScript vivo. Lo lee globals.css para decidir si esconde
  // los titulos antes de animarlos: sin JS, se quedan visibles.
  document.documentElement.classList.add('js');
  try {
    var stored = localStorage.getItem('sicamet-theme');
    var sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (sysDark ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

/**
 * El tema REAL vive en la clase `dark` del <html>, que ya puso el script del
 * <head> antes de hidratar. Se lee con useSyncExternalStore en vez de
 * `useState("light") + useEffect`, por dos razones:
 *   1. Con el patron viejo el primer render decia SIEMPRE "light". A quien
 *      tuviera modo oscuro, el interruptor le aparecia en la posicion
 *      equivocada (y con la etiqueta equivocada) hasta que hidrataba.
 *   2. El lint del proyecto marca como ERROR llamar a setState dentro de un
 *      efecto (renders en cascada).
 * El snapshot del servidor es "light" porque alli no hay <html> que consultar.
 */
const themeStore = {
  subscribe(onChange: () => void) {
    const mo = new MutationObserver(onChange);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => mo.disconnect();
  },
  get(): Theme {
    return document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
  },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    themeStore.subscribe,
    themeStore.get,
    () => "light" as Theme,
  );

  const applyTheme = useCallback((next: Theme) => {
    const root = document.documentElement;
    // El MutationObserver de arriba se encarga de avisarle a React del cambio.
    root.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("sicamet-theme", next);
    } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Fallback si el navegador no soporta View Transitions
    if (!document.startViewTransition || prefersReduced) {
      applyTheme(next);
      return;
    }

    // flushSync aplica el cambio de tema de forma síncrona dentro del callback
    // para que el snapshot sea limpio y la transición NO se salte.
    //
    // Y esto es TODO el JavaScript que lleva la animación. El reveal
    // ("circle with blur") vive entero en globals.css, sobre los
    // pseudo-elementos ::view-transition-*. Antes aquí había un
    // `documentElement.animate()` con un `clipPath` circular: además de
    // duplicar la lógica en dos sitios, el borde salía duro y la animación
    // no arrancaba hasta que resolvía `transition.ready` —un salto visible
    // en móvil, donde ese primer frame es el más caro.
    document.startViewTransition(() => {
      flushSync(() => applyTheme(next));
    });
  }, [theme, applyTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme debe usarse dentro de <ThemeProvider>");
  return ctx;
}
