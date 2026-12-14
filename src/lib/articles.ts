import type { Faq } from "./content";

/**
 * Índice del centro de conocimiento (/recursos).
 *
 * PARA PUBLICAR UN ARTÍCULO NUEVO:
 *   1. Crea `src/content/recursos/<slug>.mdx` con el texto (Markdown).
 *   2. Agrega aquí su ficha con el MISMO slug.
 * El sitemap, llms.txt, el chatbot y los enlaces internos se actualizan solos.
 *
 * `reviewedBy`: nombre y cargo de quien revisó el contenido técnico. Déjalo sin
 * definir hasta que esa persona lo haya leído DE VERDAD; al llenarlo aparece en
 * la página y en los datos estructurados.
 */
export type Article = {
  slug: string;
  title: string;
  /** Título para Google, sin « | SICAMET». */
  seoTitle: string;
  description: string;
  /** Respuesta directa, en 2 o 3 frases. Es lo que citan los buscadores con IA. */
  answer: string;
  category: string;
  published: string;
  updated: string;
  minutes: number;
  keywords: string[];
  faqs: Faq[];
  sources: { label: string; url: string }[];
  services: string[];
  magnitudes: string[];
  reviewedBy?: { name: string; role: string };
};

const NOM_059 = {
  label: "NOM-059-SSA1-2015, Buenas prácticas de fabricación de medicamentos (DOF)",
  url: "https://dof.gob.mx/normasOficiales/5911/salud2a11_C/salud2a11_C.html",
};
const ILAC_G24 = {
  label: "ILAC-G24:2022 / OIML D 10:2022, Intervalos de recalibración (OIML, en español)",
  url: "https://www.oiml.org/en/publications/other-language-translations/spanish/d010-e22-es.pdf",
};

export const articles: Article[] = [
  {
    slug: "cada-cuanto-calibrar-un-instrumento",
    title: "¿Cada cuánto se debe calibrar un instrumento de medición?",
    seoTitle: "¿Cada cuánto calibrar un instrumento?",
    description:
      "No existe un plazo único. Conoce los factores que define la guía ILAC-G24 y cómo fijar, justificar y ajustar el intervalo de calibración de tus equipos.",
    answer:
      "No hay un plazo universal: el intervalo lo define el usuario del equipo con base en el riesgo, el uso, la deriva y los requisitos legales. Un año es un punto de partida común, pero debe ajustarse con el historial de calibraciones de cada instrumento.",
    category: "Calibración",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 5,
    keywords: [
      "cada cuánto calibrar un termómetro",
      "intervalo de calibración",
      "periodicidad de calibración",
      "frecuencia de calibración",
    ],
    faqs: [
      {
        q: "¿La calibración de un instrumento vence al año?",
        a: "El certificado describe el estado del instrumento el día que se calibró; no caduca por sí solo. La fecha de la siguiente calibración la define el usuario según su análisis de riesgo, salvo que una norma o contrato le fije un plazo.",
      },
      {
        q: "¿Quién decide cada cuánto se calibra un equipo?",
        a: "La organización que lo usa, a través de personal con competencia técnica, y debe documentar el criterio. La guía ILAC-G24 describe los factores a considerar.",
      },
      {
        q: "¿Puedo alargar el intervalo de calibración?",
        a: "Sí, si el historial lo respalda: varias calibraciones consecutivas con desviaciones pequeñas frente a tu tolerancia. La guía ILAC-G24 advierte que no es apropiado llegar a intervalos extremadamente largos.",
      },
    ],
    sources: [ILAC_G24],
    services: ["calibracion", "calibracion-en-sitio"],
    magnitudes: ["temperatura", "presion", "masa"],
  },
  {
    slug: "diferencia-calibracion-verificacion-ajuste",
    title: "Calibración, verificación y ajuste: en qué se diferencian",
    seoTitle: "Diferencia entre calibración y verificación",
    description:
      "Calibrar es comparar, verificar es decidir si cumple y ajustar es corregir. Aprende a distinguirlos con ejemplos y a pedir el servicio que necesitas.",
    answer:
      "Calibrar es comparar un instrumento contra un patrón para conocer su error y su incertidumbre. Verificar es comprobar, con evidencia, que cumple un requisito. Ajustar es intervenir el instrumento para que su lectura se acerque al valor correcto.",
    category: "Conceptos",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 4,
    keywords: [
      "diferencia entre calibración y verificación",
      "qué es calibración",
      "qué es ajuste de un instrumento",
      "calibración vs verificación",
    ],
    faqs: [
      {
        q: "¿Calibrar un equipo lo corrige?",
        a: "No. La calibración informa cuánto se desvía el instrumento. Corregirlo es un ajuste, que es una operación distinta.",
      },
      {
        q: "¿Qué va primero, el ajuste o la calibración?",
        a: "Se calibra primero para conocer el estado inicial. Si hace falta ajustar, se ajusta y se calibra de nuevo para documentar cómo quedó.",
      },
    ],
    sources: [ILAC_G24],
    services: ["calibracion", "consultoria"],
    magnitudes: ["masa", "presion", "electrica"],
  },
  {
    slug: "mapeo-termico-almacenes-nom-059",
    title: "Mapeo térmico de almacenes: qué pide la NOM-059 y cómo se hace",
    seoTitle: "Mapeo térmico de almacenes según NOM-059",
    description:
      "Qué exige la NOM-059-SSA1-2015 sobre el mapeo de temperatura y humedad, cuántos sensores usar, cuánto dura y cuándo repetirlo, con criterios de la OMS.",
    answer:
      "La NOM-059-SSA1-2015 (numeral 16.6.3.2) exige un mapeo inicial de temperatura y humedad del almacén antes de usarlo, en condiciones representativas, y repetirlo tras una valoración de riesgos o cambios importantes. La guía de la OMS sugiere al menos 7 días en almacenes a temperatura ambiente.",
    category: "Calificación",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 6,
    keywords: [
      "mapeo térmico NOM-059",
      "mapeo térmico COFEPRIS",
      "mapeo de temperatura almacén medicamentos",
      "cuántos sensores mapeo térmico",
    ],
    faqs: [
      {
        q: "¿La NOM-059 dice cada cuánto repetir el mapeo?",
        a: "No fija un plazo en meses. Indica repetirlo tras un ejercicio de valoración de riesgos o cuando haya modificaciones importantes en las instalaciones o en los equipos de control de temperatura.",
      },
      {
        q: "¿Cuántos días dura un mapeo térmico?",
        a: "Según la guía de la OMS, al menos 7 días consecutivos en almacenes a temperatura ambiente, con cinco días hábiles y un fin de semana, y entre 24 y 72 horas en cuartos fríos y congeladores.",
      },
      {
        q: "¿Dónde se colocan los sensores permanentes?",
        a: "En las zonas de mayor fluctuación que haya mostrado el mapeo, como pide el numeral 16.6.3.2 de la NOM-059-SSA1-2015.",
      },
    ],
    sources: [
      NOM_059,
      {
        label: "OMS, TRS 961, Anexo 9, Suplemento 8: Temperature mapping of storage areas (edición 2015 en TRS 992, Anexo 5)",
        url: "https://www.who.int/publications/m/item/Annex-9-g-trs-961",
      },
    ],
    services: ["mapeo-termico", "red-de-frio"],
    magnitudes: ["mediciones-especiales", "temperatura", "humedad"],
  },
  {
    slug: "calificacion-dq-iq-oq-pq",
    title: "Calificación DQ, IQ, OQ y PQ explicada paso a paso",
    seoTitle: "Calificación DQ, IQ, OQ y PQ paso a paso",
    description:
      "Qué demuestra cada etapa de la calificación de equipos según la NOM-059-SSA1-2015, qué evidencia se genera y los errores que más retrasan un proyecto.",
    answer:
      "La calificación tiene cuatro etapas consecutivas: diseño (DQ), instalación (IQ), operación (OQ) y desempeño (PQ). La NOM-059-SSA1-2015 (numeral 9.6) pide concluir satisfactoriamente cada una antes de pasar a la siguiente.",
    category: "Calificación",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 5,
    keywords: [
      "DQ IQ OQ PQ",
      "calificación de equipos farmacéuticos",
      "qué es IQ OQ PQ",
      "calificación NOM-059",
    ],
    faqs: [
      {
        q: "¿Se puede empezar la OQ con pendientes de la IQ?",
        a: "Solo si no hay no conformidades mayores abiertas y existe una evaluación documentada de que no hay impacto significativo en la siguiente etapa, según el numeral 9.6.5 de la NOM-059-SSA1-2015.",
      },
      {
        q: "¿Un equipo que ya está en uso necesita calificación de diseño?",
        a: "La norma incluye la DQ entre las cuatro etapas. En equipos ya instalados, lo habitual es reconstruir los requisitos de usuario y documentar que el equipo los cumple. Confirma el enfoque con tu área de calidad.",
      },
    ],
    sources: [NOM_059],
    services: ["calificacion", "calificacion-de-autoclaves"],
    magnitudes: ["mediciones-especiales"],
  },
  {
    slug: "como-leer-un-certificado-de-calibracion",
    title: "Cómo leer un certificado de calibración",
    seoTitle: "Cómo leer un certificado de calibración",
    description:
      "Error, corrección, incertidumbre y factor de cobertura explicados con un ejemplo, y una lista de lo que debes revisar al recibir tu certificado.",
    answer:
      "Lo esencial de un certificado es el error (cuánto se desvía tu instrumento del patrón) y la incertidumbre (la duda de ese resultado). Para saber si el equipo te sirve, compara ambos contra la tolerancia de tu proceso.",
    category: "Calibración",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 5,
    keywords: [
      "cómo leer un certificado de calibración",
      "interpretar certificado de calibración",
      "incertidumbre de medición",
      "factor de cobertura k=2",
    ],
    faqs: [
      {
        q: "¿Qué significa k=2 en un certificado de calibración?",
        a: "Es el factor de cobertura. La incertidumbre expandida con k=2 corresponde a un nivel de confianza aproximado del 95 %, si la distribución es normal.",
      },
      {
        q: "¿El certificado dice si mi equipo está bien?",
        a: "Solo si se pidió una declaración de conformidad contra una especificación y una regla de decisión. Sin ella, el certificado informa resultados y la evaluación le corresponde al usuario.",
      },
      {
        q: "¿Dónde descargo mis certificados de SICAMET?",
        a: "En el portal certificados.sicamet.cloud, con tu Razón Social y tu Código SICAMET. Se descargan en PDF y XML, uno por uno o por lote.",
      },
    ],
    sources: [ILAC_G24],
    services: ["calibracion", "consultoria"],
    magnitudes: ["temperatura", "presion", "masa"],
  },
];

export const articleBySlug = (slug: string) =>
  articles.find((a) => a.slug === slug);
