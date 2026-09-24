"use client";

import { Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

/**
 * Switch sol/luna estilo uiverse. Dispara el reveal circular del tema.
 *
 * ANTES ERA UN `<label>` con un `<input type="checkbox" tabIndex={-1}>` dentro:
 * el `tabIndex={-1}` sacaba la casilla del orden de tabulación y el `<label>` no
 * es enfocable, así que el cambio de tema NO se podía activar con el teclado
 * (WCAG 2.1.1). Además, un `aria-label` sobre un `<label>` no lo anuncia ningún
 * lector de pantalla. Ahora es un botón real con `role="switch"`, que es el rol
 * que corresponde a un control de dos estados que se aplica al instante.
 * El aspecto visual no cambia: el CSS `.theme-switch`/`.slider` sigue igual.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Modo oscuro"
      title={isDark ? "Activar modo claro" : "Activar modo oscuro"}
      onClick={() => toggleTheme()}
      className={cn("theme-switch", className)}
    >
      <span className="slider" aria-hidden>
        <span className="sun-moon">
          <Sun className="tt-icon" strokeWidth={2.5} />
        </span>
        <span className="star s1" />
        <span className="star s2" />
        <span className="star s3" />
      </span>
    </button>
  );
}
