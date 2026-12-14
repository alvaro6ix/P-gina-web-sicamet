"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Chatbot = dynamic(
  () => import("@/components/chatbot/chatbot").then((m) => m.Chatbot),
  { ssr: false },
);
const CustomCursor = dynamic(
  () => import("./custom-cursor").then((m) => m.CustomCursor),
  { ssr: false },
);

/**
 * Chatbot y cursor: se descargan cuando el navegador queda libre, para que no
 * compitan con el texto y la imagen principal. `requestIdleCallback` no existe
 * en Safari; ahí se usa un retraso fijo.
 */
export function DeferredWidgets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const go = () => setReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(go, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(go, 1500);
    return () => clearTimeout(id);
  }, []);

  if (!ready) return null;
  return (
    <>
      <CustomCursor />
      <Chatbot />
    </>
  );
}
