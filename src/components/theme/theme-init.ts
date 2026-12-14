// Sin "use client": el layout (servidor) necesita el TEXTO del script. Desde un
// módulo de cliente recibiría una referencia, que al concatenarse sale rota.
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
