import type { Faq } from "./content";

/**
 * Contenido de las páginas /servicios/<slug>.
 *
 * Los 4 servicios base (`services` en content.ts) más los servicios que la
 * gente busca por su nombre: mapeo térmico, autoclaves, red de frío y en sitio.
 *
 * Igual que en magnitudes.ts: no prometas alcances que ema no haya acreditado
 * ni plazos que operación no haya confirmado.
 */
export type ServicePage = {
  slug: string;
  /** Nombre corto para menús, tarjetas y migajas. */
  name: string;
  h1: string;
  /** Título para Google, sin « | SICAMET». */
  title: string;
  description: string;
  keywords: string[];
  short: string;
  intro: string;
  icon: string;
  img: string;
  imgAlt: string;
  /** Qué incluye el servicio. */
  includes: string[];
  /** Cuerpo explicativo. */
  sections: { h2: string; p: string[]; list?: string[] }[];
  steps: { title: string; text: string }[];
  faqs: Faq[];
  /** slugs de magnitudes.ts */
  magnitudes: string[];
  /** slugs de articles.ts */
  articles: string[];
};

/** Proceso común de los servicios. */
const baseSteps = [
  {
    title: "Cuéntanos qué necesitas",
    text: "Envíanos la lista de equipos, sus intervalos de uso y la norma que debes cumplir.",
  },
  {
    title: "Recibe tu cotización",
    text: "Revisamos el alcance y te enviamos una propuesta sin costo.",
  },
  {
    title: "Ejecutamos el servicio",
    text: "En laboratorio o en sitio, con patrones trazables y bajo ISO/IEC 17025.",
  },
  {
    title: "Descarga tus certificados",
    text: "Quedan disponibles en el portal en línea, en PDF y XML.",
  },
];

export const servicePages: ServicePage[] = [
  {
    slug: "calibracion",
    name: "Calibración acreditada",
    h1: "Calibración de equipos acreditada ISO/IEC 17025",
    title: "Calibración de equipos acreditada ISO/IEC 17025",
    description:
      "Calibración de instrumentos en laboratorio o en sitio, con 12 acreditaciones ema bajo ISO/IEC 17025:2017. Laboratorio en Toluca, servicio en todo México.",
    keywords: [
      "calibración de equipos",
      "calibración acreditada",
      "laboratorio de calibración Toluca",
      "calibración de instrumentos de medición",
      "laboratorio de calibración México",
    ],
    short: "En sitio o en laboratorio, con certificado reconocido por ema.",
    intro:
      "Calibramos tus instrumentos en laboratorio o en tu planta, con trazabilidad a patrones nacionales y certificado respaldado por 12 acreditaciones de ema, a.c.",
    icon: "Gauge",
    img: "/img/calibracion.webp",
    imgAlt: "Balanza analítica durante una medición en laboratorio",
    includes: [
      "Calibración en laboratorio (In-Lab SICAMET)",
      "Calibración en sitio (In-Plant)",
      "Puntos de calibración según tu uso real",
      "Servicios de ajuste cuando el equipo lo permite",
      "Pólizas de servicio y mantenimiento preventivo",
      "Certificados en línea, en PDF y XML",
    ],
    sections: [
      {
        h2: "¿Qué obtienes con una calibración acreditada?",
        p: [
          "Un certificado que dice cuánto se desvía tu instrumento respecto a un patrón y con qué incertidumbre. Que sea acreditada significa que un tercero, la entidad mexicana de acreditación (ema), evaluó la competencia técnica del laboratorio para esa medición en particular.",
          "Es la opción adecuada si tu instrumento se usa en una industria regulada, si sirve de referencia para otros equipos o si tu sistema de calidad exige demostrar la trazabilidad de las mediciones.",
        ],
      },
      {
        h2: "¿En laboratorio o en sitio?",
        p: [
          "En laboratorio las condiciones ambientales están controladas, lo que favorece a los instrumentos portátiles. En sitio el equipo no viaja y se evalúa donde trabaja: conviene para balanzas, sistemas de monitoreo continuo y equipos que no se pueden detener o mover.",
        ],
      },
      {
        h2: "Calibración personalizada en tus puntos críticos",
        p: [
          "Un certificado con puntos genéricos puede no cubrir la zona en la que trabajas. Definimos contigo los puntos según tu proceso, para que el resultado sirva donde tomas decisiones.",
        ],
      },
    ],
    steps: baseSteps,
    faqs: [
      {
        q: "¿Cuánto tarda una calibración?",
        a: "En laboratorio, las calibraciones estándar de temperatura o presión tardan alrededor de 10 días hábiles. El tiempo varía según el equipo, y en sitio se acuerda la fecha contigo.",
      },
      {
        q: "¿La calibración incluye el ajuste del equipo?",
        a: "Son operaciones distintas. Ofrecemos servicios de ajuste cuando el equipo lo permite; indícalo al cotizar para considerarlo en la propuesta.",
      },
      {
        q: "¿El certificado sirve para auditorías?",
        a: "Los certificados de calibración acreditada se emiten bajo ISO/IEC 17025:2017 con acreditación de ema. Revisa con tu auditor que el alcance y los puntos calibrados cubran tu requisito específico.",
      },
      {
        q: "¿Atienden fuera del Estado de México?",
        a: "Sí. El laboratorio está en Toluca y damos servicio en todo el país.",
      },
    ],
    magnitudes: ["temperatura", "presion", "masa", "humedad", "flujo", "fuerza", "volumen", "optica", "electrica", "dimensional", "analizadores-especificos"],
    articles: ["cada-cuanto-calibrar-un-instrumento", "diferencia-calibracion-verificacion-ajuste", "como-leer-un-certificado-de-calibracion"],
  },
  {
    slug: "calibracion-en-sitio",
    name: "Calibración en sitio",
    h1: "Calibración en sitio, sin mover tus equipos",
    title: "Calibración en sitio de equipos e instrumentos",
    description:
      "Calibración en tu planta o laboratorio para sistemas de monitoreo, balanzas y equipos que no pueden detenerse. Con certificado y servicio en todo México.",
    keywords: [
      "calibración en sitio",
      "calibración en planta",
      "calibración a domicilio",
      "calibración de equipos industriales en sitio",
    ],
    short: "Vamos a tu planta: ideal para equipos que no puedes detener ni mover.",
    intro:
      "Llevamos la calibración a tu planta para que no tengas que desmontar, enviar ni esperar el regreso de tus instrumentos. Siempre con certificado de calibración.",
    icon: "Wrench",
    img: "/img/laboratorio.webp",
    imgAlt: "Multímetro e instrumentos de medición sobre una mesa de trabajo",
    includes: [
      "Servicio en tus instalaciones, en todo el país",
      "Instrumentos de sistemas de monitoreo continuo",
      "Programación acordada con tu operación",
      "Certificado de calibración de cada instrumento",
    ],
    sections: [
      {
        h2: "¿Cuándo conviene calibrar en sitio?",
        p: ["Hay equipos que no deberían salir de su lugar, o que pierden más en el traslado de lo que ganan en el laboratorio."],
        list: [
          "Sistemas de monitoreo continuo que no pueden apagarse",
          "Balanzas y básculas, cuya lectura depende de dónde están instaladas",
          "Equipos grandes, fijos o integrados a una línea",
          "Lotes numerosos de instrumentos en la misma planta",
        ],
      },
      {
        h2: "Qué preparar antes de la visita",
        p: ["Una visita bien preparada evita vueltas y tiempos muertos."],
        list: [
          "Lista de equipos con marca, modelo, identificación e intervalo",
          "Permisos de acceso y requisitos de seguridad de la planta",
          "Ventana de tiempo disponible para cada equipo",
          "Una persona de contacto que conozca el proceso",
        ],
      },
    ],
    steps: [
      { title: "Envíanos tu lista de equipos", text: "Con marca, modelo, intervalo e identificación de cada instrumento." },
      { title: "Confirmamos qué va en sitio", text: "Algunos instrumentos rinden mejor en laboratorio; te decimos cuáles." },
      { title: "Acordamos la fecha", text: "Coordinamos la visita para afectar lo menos posible tu operación." },
      { title: "Descarga tus certificados", text: "Disponibles en el portal en línea, en PDF y XML." },
    ],
    faqs: [
      {
        q: "¿Hacen calibraciones a domicilio en mi planta?",
        a: "Sí. Ofrecemos calibración In-Plant en las instalaciones del cliente, incluso para sistemas de monitoreo continuo, con certificado de calibración.",
      },
      {
        q: "¿A qué ciudades van?",
        a: "Damos servicio en todo México desde nuestro laboratorio en Toluca, Estado de México. La logística se define en la cotización.",
      },
      {
        q: "¿Todos los instrumentos se pueden calibrar en sitio?",
        a: "No siempre. Depende del instrumento, de la exactitud que necesitas y de las condiciones del lugar. Con tu lista de equipos te decimos cuáles conviene llevar al laboratorio.",
      },
    ],
    magnitudes: ["masa", "temperatura", "presion", "humedad", "electrica"],
    articles: ["cada-cuanto-calibrar-un-instrumento", "como-leer-un-certificado-de-calibracion"],
  },
  {
    slug: "calificacion",
    name: "Calificación de equipos y áreas",
    h1: "Calificación de equipos y áreas (DQ, IQ, OQ, PQ)",
    title: "Calificación de equipos y áreas DQ, IQ, OQ, PQ",
    description:
      "Calificación de equipos, almacenes y áreas limpias para la industria farmacéutica, con acreditación ema ME-01. Diseño, instalación, operación y desempeño.",
    keywords: [
      "calificación de equipos",
      "calificación DQ IQ OQ PQ",
      "calificación de áreas limpias",
      "ISO 14644",
      "plan maestro de calificación",
    ],
    short: "Evidencia documentada de que tus equipos y áreas cumplen.",
    intro:
      "Demostramos con evidencia documentada que tus equipos y áreas funcionan como deben, desde el diseño hasta el uso rutinario, bajo Buenas Prácticas de Fabricación e ISO/IEC 17025.",
    icon: "ShieldCheck",
    img: "/img/calificacion.webp",
    imgAlt: "Persona ajustando los controles de un equipo electrónico",
    includes: [
      "Calificación de diseño, instalación, operación y desempeño",
      "Plan Maestro de Calificación",
      "Acompañamiento en los Requerimientos de Usuario",
      "Calificación de áreas limpias (ISO 14644)",
      "Mapeos térmicos de almacenes y cámaras",
      "Análisis estadístico e informe de resultados",
    ],
    sections: [
      {
        h2: "Las cuatro etapas de la calificación",
        p: [
          "La NOM-059-SSA1-2015 pide cuatro etapas consecutivas (numeral 9.6): diseño, instalación, operación y desempeño. Cada una debe concluir satisfactoriamente antes de iniciar la siguiente.",
        ],
        list: [
          "DQ, diseño: el equipo se eligió con base en los requisitos de usuario",
          "IQ, instalación: se instaló conforme al diseño y al fabricante",
          "OQ, operación: funciona en todo su intervalo de operación",
          "PQ, desempeño: cumple en condiciones de uso rutinario",
        ],
      },
      {
        h2: "Qué podemos calificar",
        p: [
          "Nuestra acreditación ME-01 cubre la calificación de medios isotermos, como estufas, incubadoras, autoclaves, almacenes, refrigeradores, cámaras climáticas y ultracongeladores, además de instrumentación analítica.",
          "Después te ayudamos a mantener el estado calificado con un programa de calibración de los instrumentos críticos.",
        ],
      },
    ],
    steps: [
      { title: "Definimos el alcance", text: "Revisamos equipos, requisitos de usuario y norma aplicable." },
      { title: "Acordamos el protocolo", text: "Pruebas, criterios de aceptación y calendario, antes de empezar." },
      { title: "Ejecutamos las etapas", text: "En orden, con instrumentos calibrados y trazables." },
      { title: "Entregamos el informe", text: "Resultados, análisis estadístico y conclusiones." },
    ],
    faqs: [
      {
        q: "¿Cuál es la diferencia entre calificación y validación?",
        a: "La calificación demuestra que un equipo, área o sistema es adecuado para su uso. La validación demuestra que un proceso completo da resultados consistentes. Por eso primero se califican los equipos y después se valida el proceso.",
      },
      {
        q: "¿Puedo pedir solo una etapa, por ejemplo la PQ?",
        a: "Sí, siempre que exista evidencia de que las etapas anteriores concluyeron satisfactoriamente. Si no la tienes, lo revisamos contigo para definir por dónde empezar.",
      },
      {
        q: "¿Cuándo hay que recalificar un equipo?",
        a: "Cuando hay cambios importantes, reparaciones mayores o reubicación, y con la periodicidad que defina tu análisis de riesgo.",
      },
    ],
    magnitudes: ["mediciones-especiales", "temperatura", "humedad", "presion", "flujo"],
    articles: ["calificacion-dq-iq-oq-pq", "mapeo-termico-almacenes-nom-059"],
  },
  {
    slug: "mapeo-termico",
    name: "Mapeo térmico",
    h1: "Mapeo térmico de almacenes y cámaras",
    title: "Mapeo térmico de almacenes y cámaras frías",
    description:
      "Mapeo de temperatura y humedad de almacenes, cámaras frías y refrigeradores conforme a NOM-059 y OMS, con acreditación ema ME-01. Servicio en todo México.",
    keywords: [
      "mapeo térmico",
      "mapeo térmico de almacenes",
      "mapeo de temperatura y humedad",
      "mapeo térmico NOM-059",
      "mapeo térmico COFEPRIS",
    ],
    short: "Encuentra los puntos calientes y fríos de tu almacén.",
    intro:
      "Medimos cómo se distribuyen la temperatura y la humedad en todo tu almacén, cámara o refrigerador, para identificar las zonas de riesgo y colocar tus sensores donde sí importa.",
    icon: "Thermometer",
    img: "/img/vaisala.webp",
    imgAlt: "Registrador con pantalla y sondas para monitoreo ambiental",
    includes: [
      "Protocolo con ubicación y justificación de sensores",
      "Registradores calibrados y trazables",
      "Identificación de puntos calientes y fríos",
      "Recomendación de dónde colocar el monitoreo permanente",
      "Análisis estadístico e informe de resultados",
    ],
    sections: [
      {
        h2: "Qué exige la NOM-059 sobre el mapeo",
        p: [
          "La NOM-059-SSA1-2015 pide un mapeo inicial de temperatura y humedad del área de almacenamiento antes de usarla y en condiciones representativas (numeral 16.6.3.2).",
          "También indica que los equipos de monitoreo se ubiquen según los resultados, en las zonas de mayor fluctuación, y que el mapeo se repita tras una valoración de riesgos o cuando haya modificaciones importantes en las instalaciones o en los equipos de control de temperatura.",
        ],
      },
      {
        h2: "Cómo se diseña el estudio",
        p: ["Nos apoyamos en la guía de la OMS para mapeo de áreas de almacenamiento, que da criterios prácticos:"],
        list: [
          "Sensores en cuadrícula, típicamente cada 5 a 10 metros, y a varias alturas",
          "En almacenes a temperatura ambiente, al menos 7 días seguidos con fin de semana incluido",
          "En cuartos fríos y congeladores, entre 24 y 72 horas",
          "Si la estación del año influye, un estudio en la época más cálida y otro en la más fría",
        ],
      },
    ],
    steps: [
      { title: "Recorremos el área", text: "Dimensiones, racks, puertas, ventilación y operación diaria." },
      { title: "Diseñamos el protocolo", text: "Número y posición de sensores, duración y criterios de aceptación." },
      { title: "Medimos", text: "En condiciones representativas de tu operación." },
      { title: "Entregamos el informe", text: "Mapa de puntos críticos y recomendaciones de monitoreo." },
    ],
    faqs: [
      {
        q: "¿Cuántos sensores lleva un mapeo térmico?",
        a: "Depende de las dimensiones y la distribución. La guía de la OMS propone una cuadrícula con registradores cada 5 a 10 metros y a distintas alturas. El número exacto se justifica en el protocolo.",
      },
      {
        q: "¿Cuánto dura un mapeo térmico?",
        a: "La guía de la OMS indica que, en almacenes a temperatura ambiente, suele durar al menos 7 días consecutivos, incluido un fin de semana. En cuartos fríos y congeladores, entre 24 y 72 horas, o más si se justifica.",
      },
      {
        q: "¿Cada cuánto se repite el mapeo?",
        a: "La NOM-059 no fija un plazo: pide repetirlo tras una valoración de riesgos o cuando haya modificaciones importantes en las instalaciones o en los equipos de control de temperatura.",
      },
      {
        q: "¿El mapeo se hace con el almacén vacío o lleno?",
        a: "La norma pide condiciones representativas, es decir, parecidas a la operación real. La carga afecta el flujo de aire, así que el protocolo define en qué condiciones se mide.",
      },
    ],
    magnitudes: ["mediciones-especiales", "temperatura", "humedad"],
    articles: ["mapeo-termico-almacenes-nom-059", "calificacion-dq-iq-oq-pq"],
  },
  {
    slug: "calificacion-de-autoclaves",
    name: "Calificación de autoclaves",
    h1: "Calificación de autoclaves",
    title: "Calificación de autoclaves acreditada ema",
    description:
      "Calificación de autoclaves (DQ, IQ, OQ, PQ) con acreditación ema ME-01: distribución de temperatura, patrón de carga y evidencia para la industria regulada.",
    keywords: [
      "calificación de autoclaves",
      "calificación de autoclave IQ OQ PQ",
      "distribución de temperatura autoclave",
      "validación de autoclave",
    ],
    short: "Evidencia de que el calor llega a toda la carga.",
    intro:
      "Comprobamos cómo se comporta la temperatura en la cámara de tu autoclave y documentamos cada etapa de la calificación, con acreditación ema ME-01.",
    icon: "Gauge",
    img: "/img/laboratorio2.webp",
    imgAlt: "Personal trabajando con material de vidrio en un laboratorio",
    includes: [
      "Etapas DQ, IQ, OQ y PQ, completas o por separado",
      "Estudio de distribución de temperatura en la cámara",
      "Pruebas con tu patrón de carga habitual",
      "Calibración de los instrumentos de temperatura y presión",
      "Informe con análisis de resultados",
    ],
    sections: [
      {
        h2: "Por qué no basta con el indicador del equipo",
        p: [
          "El sensor del autoclave mide en un punto. El aire atrapado, el drenaje o una carga mal acomodada pueden dejar zonas frías que ese sensor no ve. La calificación coloca sensores en toda la cámara para encontrarlas.",
        ],
      },
      {
        h2: "Qué se revisa en cada etapa",
        p: ["Las cuatro etapas son consecutivas y cada una se cierra antes de abrir la siguiente."],
        list: [
          "DQ: el equipo corresponde a los requisitos de usuario",
          "IQ: instalación, servicios y documentación conforme al fabricante",
          "OQ: distribución de temperatura y funcionamiento en el intervalo de operación",
          "PQ: desempeño con carga, en condiciones de uso rutinario",
        ],
      },
    ],
    steps: [
      { title: "Datos del equipo", text: "Marca, modelo, volumen, ciclos que usas y tipo de carga." },
      { title: "Protocolo", text: "Pruebas, posición de sensores y criterios de aceptación." },
      { title: "Ejecución", text: "Con instrumentos calibrados y trazables." },
      { title: "Informe", text: "Resultados, puntos críticos y conclusiones." },
    ],
    faqs: [
      {
        q: "¿Cada cuánto se recalifica un autoclave?",
        a: "Con la periodicidad que defina tu análisis de riesgo y cada vez que haya una reparación mayor, un cambio de ciclo o de patrón de carga, o una reubicación.",
      },
      {
        q: "¿Incluyen indicadores biológicos?",
        a: "El estudio térmico es parte de la calificación. Si tu protocolo requiere reto biológico, indícalo al cotizar para definir el alcance.",
      },
      {
        q: "¿También calibran el manómetro y el termómetro del autoclave?",
        a: "Sí, con las acreditaciones P-51 de presión y T-56 de temperatura. Conviene tenerlos calibrados antes de iniciar la calificación.",
      },
    ],
    magnitudes: ["mediciones-especiales", "temperatura", "presion"],
    articles: ["calificacion-dq-iq-oq-pq", "cada-cuanto-calibrar-un-instrumento"],
  },
  {
    slug: "red-de-frio",
    name: "Red de frío",
    h1: "Validación de red de frío",
    title: "Validación de red de frío para medicamentos",
    description:
      "Calificación de refrigeradores, cámaras frías y ultracongeladores, mapeo térmico y calibración de sensores para la red de frío de medicamentos y vacunas.",
    keywords: [
      "validación de red de frío",
      "red de frío medicamentos",
      "calificación de cámaras frías",
      "calificación de ultracongeladores",
      "cadena de frío calibración",
    ],
    short: "Refrigeradores, cámaras y ultracongeladores bajo control.",
    intro:
      "Evaluamos los elementos críticos de tu red de frío, desde el refrigerador hasta el sensor que lo vigila, con criterios de la OMS y recomendaciones de ISPE.",
    icon: "Droplets",
    img: "/img/vaisala.webp",
    imgAlt: "Registrador y sondas para monitoreo ambiental",
    includes: [
      "Calificación de refrigeradores, cámaras y ultracongeladores",
      "Mapeo térmico de cada equipo o área",
      "Calibración de sensores y registradores",
      "Soporte a sistemas de monitoreo Vaisala",
      "Informe con análisis de resultados",
    ],
    sections: [
      {
        h2: "Dónde se rompe una red de frío",
        p: ["Casi nunca falla todo a la vez. Lo común es que falle un eslabón que nadie estaba midiendo:"],
        list: [
          "Un refrigerador con zonas fuera de intervalo cerca de la puerta o del evaporador",
          "Un sensor descalibrado que reporta temperaturas correctas que no lo son",
          "Un sistema de respaldo que nunca se probó en operación real",
          "Un transporte sin mapeo en condiciones representativas",
        ],
      },
      {
        h2: "Qué pide la norma",
        p: [
          "La NOM-059-SSA1-2015 pide que el equipo de monitoreo de los vehículos con control de temperatura se mantenga y calibre a intervalos regulares, y que se hagan mapeos en condiciones representativas considerando las variaciones estacionales (numeral 16.12.4.4).",
          "Para áreas de almacenamiento exige un mapeo inicial antes de su uso (numeral 16.6.3.2).",
        ],
      },
    ],
    steps: [
      { title: "Inventario", text: "Identificamos equipos, áreas y sensores de tu red de frío." },
      { title: "Prioridades", text: "Ordenamos por riesgo para empezar por lo crítico." },
      { title: "Estudios", text: "Calificación, mapeo y calibración de cada elemento." },
      { title: "Informe", text: "Evidencia documentada y recomendaciones." },
    ],
    faqs: [
      {
        q: "¿Califican ultracongeladores?",
        a: "Sí. Los ultracongeladores están en el alcance de la acreditación ME-01, igual que refrigeradores y cámaras climáticas.",
      },
      {
        q: "¿Cuánto dura el mapeo de un cuarto frío?",
        a: "La guía de la OMS indica entre 24 y 72 horas, o más si se justifica. Si hay dos unidades de refrigeración, recomienda medir con cada una trabajando por separado.",
      },
      {
        q: "¿Trabajan con sistemas de monitoreo Vaisala?",
        a: "Sí. Somos partner de servicio de Vaisala en México: calibración, reemplazo de sensores y atención de garantías.",
      },
    ],
    magnitudes: ["mediciones-especiales", "temperatura", "humedad"],
    articles: ["mapeo-termico-almacenes-nom-059", "cada-cuanto-calibrar-un-instrumento"],
  },
  {
    slug: "vaisala",
    name: "Servicio Vaisala",
    h1: "Servicio y calibración Vaisala en México",
    title: "Servicio y calibración Vaisala en México",
    description:
      "Único partner de servicio Vaisala en México: calibración, ajuste, reemplazo de sensores, garantías y Care Calibration Service hasta por 3 años.",
    keywords: [
      "Vaisala México",
      "calibración Vaisala",
      "servicio técnico Vaisala",
      "reparación Vaisala",
      "Care Calibration Service",
    ],
    short: "Calibración, sensores y garantías con respaldo del fabricante.",
    intro:
      "Atendemos tus instrumentos Vaisala sin enviarlos al extranjero: calibración, ajuste, cambio de sensores y garantías, como único partner de servicio en el país.",
    icon: "Award",
    img: "/img/vaisala.webp",
    imgAlt: "Registrador Vaisala con sondas de medición",
    includes: [
      "Prueba funcional del instrumento",
      "Calibración con trazabilidad a patrones nacionales",
      "Ajuste y reemplazo de filtro según sea necesario",
      "Certificado de calibración e informe de servicio",
      "Reemplazo de sensores y reparaciones",
      "Atención de garantías",
    ],
    sections: [
      {
        h2: "Calibración acreditada para equipos Vaisala",
        p: [
          "Calibramos presión barométrica, humedad relativa, punto de rocío y temperatura bajo ISO/IEC 17025:2017. Al hacerlo en México, tu instrumento evita el riesgo de daño o pérdida en un envío internacional.",
        ],
      },
      {
        h2: "Care Calibration Service",
        p: ["Es un acuerdo que planifica tus calibraciones con anticipación, en lugar de cotizarlas una por una."],
        list: [
          "Calibraciones planificadas hasta por 3 años",
          "El mismo precio durante toda la vigencia del contrato",
          "Prioridad en el centro de servicio",
          "Ajustes a las exactitudes de fábrica",
        ],
      },
    ],
    steps: [
      { title: "Identifica tu equipo", text: "Modelo, número de serie y el problema o servicio que necesitas." },
      { title: "Solicita el servicio", text: "Te indicamos cómo enviarlo o coordinamos la visita." },
      { title: "Diagnóstico y servicio", text: "Prueba funcional, calibración y ajuste si hace falta." },
      { title: "Recibe tu equipo", text: "Con certificado de calibración e informe de servicio." },
    ],
    faqs: [
      {
        q: "¿SICAMET atiende garantías de Vaisala?",
        a: "Sí. Como centro de servicio Vaisala gestionamos garantías, reemplazo de sensores y corrección de fallas.",
      },
      {
        q: "¿Qué instrumentos Vaisala calibran?",
        a: "De presión barométrica, humedad relativa, punto de rocío y temperatura. Envíanos el modelo y el número de serie para confirmarlo.",
      },
      {
        q: "¿Qué es Care Calibration Service?",
        a: "Es un acuerdo de calibración programada hasta por 3 años, con precio fijo durante el contrato, prioridad en el servicio y extensión de la garantía establecida por Vaisala.",
      },
    ],
    magnitudes: ["humedad", "temperatura", "presion"],
    articles: ["cada-cuanto-calibrar-un-instrumento", "mapeo-termico-almacenes-nom-059"],
  },
  {
    slug: "consultoria",
    name: "Consultoría y capacitación",
    h1: "Capacitación y consultoría en metrología",
    title: "Cursos y consultoría en metrología e ISO 17025",
    description:
      "Cursos de metrología, asesoría para acreditar laboratorios ISO/IEC 17025 y programas a la medida. En línea, presencial o en nuestro laboratorio en Toluca.",
    keywords: [
      "cursos de metrología",
      "capacitación en metrología",
      "asesoría ISO 17025",
      "consultoría acreditación de laboratorios",
    ],
    short: "Cursos y asesoría de quienes lo aplican todos los días.",
    intro:
      "Formamos a tu equipo y te acompañamos en la acreditación de tu laboratorio, con la experiencia de operar a diario bajo ISO/IEC 17025.",
    icon: "GraduationCap",
    img: "/img/capacitacion.webp",
    imgAlt: "Técnica con bata de SICAMET trabajando con pesas en el laboratorio",
    includes: [
      "Metrología industrial",
      "Administración de laboratorios ISO/IEC 17025",
      "Asesoría para la acreditación de laboratorios",
      "Evaluación de la conformidad y reglas de decisión",
      "Modalidad en línea, presencial e In-Lab",
      "Programas a la medida",
    ],
    sections: [
      {
        h2: "Modalidades",
        p: ["Elegimos contigo el formato según tu equipo y el tema:"],
        list: [
          "En línea, para equipos distribuidos",
          "Presencial, en tus instalaciones",
          "In-Lab, en el laboratorio de SICAMET, con equipo real",
          "Sedes en Querétaro, Guadalajara, Toluca y Ciudad de México",
        ],
      },
      {
        h2: "Asesoría para acreditar tu laboratorio",
        p: [
          "Te apoyamos a preparar tu laboratorio de calibración conforme a los requisitos de ISO/IEC 17025, y a definir reglas de decisión documentadas para declarar conformidad según los criterios de ILAC.",
        ],
      },
    ],
    steps: [
      { title: "Platícanos tu objetivo", text: "Qué necesita resolver tu equipo y quiénes participarán." },
      { title: "Definimos el temario", text: "Adaptado a tus instrumentos y a tu norma." },
      { title: "Impartimos", text: "En línea, en tu planta o en nuestro laboratorio." },
      { title: "Damos seguimiento", text: "Resolvemos las dudas que surjan al aplicarlo." },
    ],
    faqs: [
      {
        q: "¿En qué ciudades dan cursos presenciales?",
        a: "En Querétaro, Guadalajara, Toluca y Ciudad de México, además de en tus propias instalaciones y en línea.",
      },
      {
        q: "¿Pueden hacer un curso a la medida?",
        a: "Sí. Desarrollamos programas según los requerimientos de cada cliente.",
      },
      {
        q: "¿La asesoría garantiza la acreditación?",
        a: "No, y nadie puede garantizarla: la decisión es de la entidad de acreditación. La asesoría te ayuda a llegar preparado a la evaluación.",
      },
    ],
    magnitudes: [],
    articles: ["diferencia-calibracion-verificacion-ajuste", "como-leer-un-certificado-de-calibracion"],
  },
];

export const servicePageBySlug = (slug: string) =>
  servicePages.find((s) => s.slug === slug);
