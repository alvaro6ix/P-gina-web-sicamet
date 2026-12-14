import { articles } from "./articles";
import { accreditations, faqs, site, type Faq } from "./content";
import { magnitudes } from "./magnitudes";
import { servicePages } from "./service-pages";

/**
 * Lo que el chatbot aprendió de conversaciones reales.
 *
 * CÓMO SE «ENTRENA»: Gemini no aprende solo de los mensajes; responde con lo que
 * se le entrega en cada consulta. Aprender es agregar aquí la respuesta correcta
 * a una duda que contestó mal o no supo contestar. Corre `npm run bot:repaso`
 * para ver qué preguntas fallaron y cuáles se repiten.
 *
 * No se automatiza a propósito: si el bot aprendiera sin revisión, cualquiera
 * podría «enseñarle» un precio o un alcance falso y lo repetiría a los clientes.
 */
export const learned: Faq[] = [
  {
    q: "¿Cuál es el WhatsApp? / Dame el número de WhatsApp",
    a: `${site.whatsappDisplay}. Es distinto de los teléfonos fijos.`,
  },
  {
    q: "¿Atienden equipos urgentes? ¿En cuánto tiempo?",
    a: `El tiempo estándar en laboratorio es de alrededor de 10 días hábiles. No hay un plazo urgente publicado: hay que confirmarlo con el laboratorio según el equipo y la carga de trabajo. Ofrece el WhatsApp ${site.whatsappDisplay} para revisarlo de inmediato. Nunca prometas una fecha.`,
  },
  {
    q: "Tengo un equipo que no sé si funciona, ¿lo revisan? / ¿Reparan equipos?",
    a: "Los equipos Vaisala sí: hay prueba funcional, reemplazo de sensores y reparación. En otras marcas, SICAMET calibra y ofrece ajuste cuando el equipo lo permite; para un diagnóstico o reparación, pide marca, modelo y la falla, y sugiere confirmarlo por WhatsApp antes de enviar el equipo.",
  },
  {
    q: "¿Calibran baños térmicos, hornos, estufas o incubadoras?",
    a: "Estufas, incubadoras, autoclaves, refrigeradores, cámaras climáticas y ultracongeladores se califican o caracterizan con la acreditación ME-01. Los baños no aparecen por nombre en el alcance: sugiere enviar marca, modelo e intervalo para confirmarlo.",
  },
  {
    q: "¿De dónde sale el rango de las balanzas (5 g a 1 000 kg)?",
    a: "Es el alcance oficial de la acreditación ema M-77, publicado en la página de la magnitud Masa junto con su certificado en PDF.",
  },
  {
    q: "¿A qué hora abren y a qué hora cierran?",
    a: "Abren a las 8:00 y cierran a las 18:00, de lunes a viernes. Sábado y domingo no hay atención.",
  },
  {
    q: "¿Qué es la metrología?",
    a: "La ciencia de las mediciones y sus aplicaciones.",
  },
];

/** Todo el conocimiento en preguntas y respuestas, sin repetir. */
export function knowledge(): string {
  const all = [
    ...learned,
    ...faqs,
    ...servicePages.flatMap((s) => s.faqs),
    ...magnitudes.flatMap((m) => m.faqs),
    ...articles.flatMap((a) => [{ q: a.title, a: a.answer }, ...a.faqs]),
  ];
  const seen = new Set<string>();
  return all
    .filter((f) => !seen.has(f.q) && seen.add(f.q))
    .map((f) => `P: ${f.q}\nR: ${f.a}`)
    .join("\n");
}

/** Palabras (sin acentos, en minúsculas) que llevan a una página concreta. */
const PAGE_HINTS: [RegExp, string, string][] = [
  [/mape[oa]/, "/servicios/mapeo-termico", "Mapeo térmico"],
  [/autoclave/, "/servicios/calificacion-de-autoclaves", "Calificación de autoclaves"],
  [/red de frio|cadena de frio|ultracongelador|vacuna/, "/servicios/red-de-frio", "Red de frío"],
  [/vaisala/, "/servicios/vaisala", "Servicio Vaisala"],
  [/\b[io]q\b|\bdq\b|\bpq\b|calificacion|calificar|califican/, "/servicios/calificacion", "Calificación"],
  [/en sitio|a domicilio|en mi planta|vienen a/, "/servicios/calibracion-en-sitio", "Calibración en sitio"],
  [/curso|capacita|consultoria|asesoria/, "/servicios/consultoria", "Capacitación"],
  [/cada cuanto|cada cuando|periodicidad|intervalo de calibracion/, "/recursos/cada-cuanto-calibrar-un-instrumento", "Cada cuánto calibrar"],
  [/manometro|presion|barometro|vacuometro/, "/acreditaciones/presion", "Presión"],
  [/[bv]alanza|bascula|\bpesas?\b|\bmasa\b/, "/acreditaciones/masa", "Masa"],
  [/higrometro|humedad|rocio/, "/acreditaciones/humedad", "Humedad"],
  [/registrador|controlador/, "/acreditaciones/electrica", "Eléctrica"],
  [/termometro|termopar|\brtd\b|temperatura|infrarrojo/, "/acreditaciones/temperatura", "Temperatura"],
  [/pipeta|matraz|matraces|volumen|volumetric/, "/acreditaciones/volumen", "Volumen"],
  [/anemometro|rotametro|caudal|\bflujo\b/, "/acreditaciones/flujo", "Flujo"],
  [/durometro|celda de carga|\bfuerza\b/, "/acreditaciones/fuerza", "Fuerza"],
  [/luxometro|fotometro|iluminancia/, "/acreditaciones/optica", "Óptica"],
  [/dinamometro/, "/acreditaciones/analizadores-especificos", "Dinamómetros"],
  [/acreditacion|acreditad/, "/acreditaciones", "Las 12 acreditaciones"],
];

/** Página del sitio que mejor responde al mensaje, si la hay. */
export function pageFor(normalized: string) {
  const hit = PAGE_HINTS.find(([re]) => re.test(normalized));
  return hit ? { href: hit[1], label: hit[2] } : null;
}

export const accreditationLines = accreditations
  .map((a) => `- ${a.magnitude} (${a.code}): ${a.detail}`)
  .join("\n");
