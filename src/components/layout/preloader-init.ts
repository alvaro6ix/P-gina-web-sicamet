/** Marca de sesión: la presentación ya se vio. */
export const PRELOADER_KEY = "sicamet-intro";
/** Clase en <html> que oculta el preloader (ver globals.css). */
export const PRELOADER_SKIP = "sin-preloader";

/**
 * Se ejecuta en el <head>, ANTES de pintar, para que quien no deba ver el
 * preloader no lo vea ni un instante. Se salta si: no entró por la portada, ya
 * lo vio en esta sesión o pidió menos movimiento.
 */
export const preloaderInitScript = `
(function() {
  var skip = location.pathname !== '/' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { skip = skip || sessionStorage.getItem('${PRELOADER_KEY}') === '1'; } catch (e) {}
  if (skip) document.documentElement.classList.add('${PRELOADER_SKIP}');
})();
`;
