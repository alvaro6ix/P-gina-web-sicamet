"use client";

import { useEffect } from "react";
import Script from "next/script";
import { track } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Traduce el destino de un enlace al evento de conversión que le toca. */
function eventFor(href: string): string | null {
  if (/^https:\/\/(api\.whatsapp\.com|wa\.me)\//.test(href)) return "clic_whatsapp";
  if (href.startsWith("tel:")) return "clic_llamada";
  if (href.startsWith("mailto:")) return "clic_correo";
  if (href.includes("certificados.sicamet.cloud")) return "clic_portal";
  if (href.endsWith(".pdf")) return "ver_acreditacion_pdf";
  return null;
}

/**
 * Google Analytics 4 + eventos de conversión.
 *
 * Sin `NEXT_PUBLIC_GA_ID` no carga nada. Un solo escucha en el documento cubre
 * TODOS los enlaces (también los que se agreguen después y los del chatbot), en
 * vez de poner un onClick en cada botón. El envío de formularios se mide aparte
 * en `LeadForm`, porque solo cuenta cuando el correo salió de verdad.
 *
 * Publicidad denegada por defecto: aquí solo se mide uso del sitio.
 */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href");
      const name = href && eventFor(href);
      if (name) track(name, { pagina: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="lazyOnload"
      />
    </>
  );
}
