import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

/**
 * Rastreadores de MOTORES DE RESPUESTA (AEO/GEO). Se listan de forma explícita
 * y permitida a propósito: queremos que ChatGPT, Claude, Perplexity, Gemini y
 * Copilot puedan leer y CITAR a SICAMET. Un `User-agent: *` genérico les basta,
 * pero varios de estos bots priorizan la regla que los nombra, y dejarlo escrito
 * evita que alguien los bloquee por accidente más adelante.
 * Bytespider (ByteDance) se quitó a propósito: rastrea de forma muy agresiva y
 * casi no aporta visibilidad en México. Sigue cubierto por la regla general.
 */
const ANSWER_ENGINE_BOTS = [
  "GPTBot", // ChatGPT (entrenamiento)
  "OAI-SearchBot", // ChatGPT Search
  "ChatGPT-User", // navegación en vivo de ChatGPT
  "ClaudeBot", // Claude (entrenamiento)
  "Claude-User", // navegación en vivo de Claude
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended", // Gemini / AI Overviews
  "Applebot-Extended",
  "meta-externalagent",
  "cohere-ai",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // OJO: el aviso de privacidad NO va aquí. Lleva `noindex` en su
        // metadata, y para que el buscador LEA ese noindex tiene que poder
        // rastrear la página; bloquearla en robots.txt consigue lo contrario
        // (queda indexada «sin descripción disponible»).
        disallow: ["/api/"],
      },
      // Next admite un arreglo de user-agents por regla (ver docs de robots.txt).
      { userAgent: ANSWER_ENGINE_BOTS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
