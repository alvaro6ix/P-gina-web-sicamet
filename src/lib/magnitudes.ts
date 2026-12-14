import { accreditations, type Accreditation, type Faq } from "./content";

/**
 * Contenido de las páginas /acreditaciones/<slug>, una por magnitud.
 *
 * POR QUÉ UNA PÁGINA POR MAGNITUD: Google no posiciona anclas
 * (/acreditaciones#P-51). Quien busca «calibración de manómetros» necesita
 * aterrizar en una página que hable solo de eso.
 *
 * REGLA DE ORO: ningún alcance, rango o método se escribe aquí si no está ya en
 * el alcance oficial (`accreditations[].detail` en content.ts). Lo demás es
 * explicación general de metrología. Nunca prometas algo que ema no acreditó.
 */
export type Magnitude = {
  slug: string;
  /** Clave ema; enlaza con `accreditations` de content.ts. */
  code: string;
  /** Desde cuándo está vigente, según el certificado en PDF. */
  since: number;
  /** H1: lo que la gente busca, no el nombre interno. */
  h1: string;
  /** Título para Google, sin « | SICAMET». Ideal: menos de 52 caracteres. */
  title: string;
  /** Descripción para Google: 120 a 160 caracteres. */
  description: string;
  keywords: string[];
  intro: string;
  /** Instrumentos dentro del alcance acreditado. */
  instruments: { name: string; note: string }[];
  why: string;
  /** Datos que aceleran la cotización. */
  prepare: string[];
  faqs: Faq[];
  services: string[];
  articles: string[];
};

export const magnitudes: Magnitude[] = [
  {
    slug: "temperatura",
    code: "T-56",
    since: 2011,
    h1: "Calibración de termómetros y sensores de temperatura",
    title: "Calibración de termómetros y sensores acreditada",
    description:
      "Calibración acreditada ema T-56 de termómetros, termopares, RTD y termómetros infrarrojos: contacto de -90 a 700 °C y radiación de 0 a 500 °C.",
    keywords: [
      "calibración de termómetros",
      "calibración de termopares",
      "calibración de RTD",
      "calibración de termómetro infrarrojo",
      "calibración de temperatura Toluca",
    ],
    intro:
      "Calibramos termómetros de contacto de -90 °C a 700 °C y termómetros de radiación (infrarrojos, sin contacto) de 0 °C a 500 °C, por comparación directa y con acreditación ema T-56 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Termómetros de lectura directa", note: "De contacto, de -90 °C a 700 °C" },
      { name: "Termopares", note: "Dentro del alcance de contacto" },
      { name: "Termómetros de resistencia de platino (RTD)", note: "Dentro del alcance de contacto" },
      { name: "Termómetros de líquido en vidrio", note: "Dentro del alcance de contacto" },
      { name: "Transmisores con señal de salida eléctrica", note: "Dentro del alcance de contacto" },
      { name: "Termómetros de radiación (infrarrojos)", note: "Sin contacto, de 0 °C a 500 °C" },
    ],
    why: "La temperatura decide si un medicamento se conserva, si un proceso térmico fue efectivo o si un lote cumple. Los sensores derivan con el uso, sobre todo si trabajan en ciclos o cerca de su límite, y esa deriva no se nota a simple vista: solo aparece al comparar contra un patrón.",
    prepare: [
      "Tipo de sensor o termómetro, marca y modelo",
      "Intervalo en el que lo usas y puntos críticos",
      "Resolución y tolerancia de tu proceso",
      "Si lo necesitas en laboratorio o en sitio",
    ],
    faqs: [
      {
        q: "¿Calibran termómetros infrarrojos?",
        a: "Sí. Los termómetros de radiación (sin contacto) se calibran de 0 °C a 500 °C dentro de la acreditación T-56.",
      },
      {
        q: "¿Qué rango de temperatura cubre la acreditación de SICAMET?",
        a: "Sensores de contacto de -90 °C a 700 °C y termómetros de radiación de 0 °C a 500 °C, ambos por comparación directa.",
      },
      {
        q: "¿En cuántos puntos se calibra un termómetro?",
        a: "Depende del uso. Lo recomendable es cubrir el intervalo de trabajo e incluir los puntos críticos de tu proceso. Dinos en qué temperaturas lo usas y definimos los puntos contigo en la cotización.",
      },
      {
        q: "¿Pueden calibrar registradores y controladores de temperatura?",
        a: "Sí. Los registradores, controladores y transmisores que reciben señal de termopar o RTD de platino se calibran por simulación eléctrica, con la acreditación E-111 de la magnitud Eléctrica.",
      },
    ],
    services: ["calibracion", "mapeo-termico", "calibracion-en-sitio"],
    articles: ["cada-cuanto-calibrar-un-instrumento", "mapeo-termico-almacenes-nom-059"],
  },
  {
    slug: "presion",
    code: "P-51",
    since: 2011,
    h1: "Calibración de manómetros y transmisores de presión",
    title: "Calibración de manómetros y presión acreditada",
    description:
      "Calibración acreditada ema P-51 de manómetros hasta 135 MPa, presión diferencial desde 5 Pa, barómetros, vacuómetros y transmisores de presión.",
    keywords: [
      "calibración de manómetros",
      "calibración de manómetros Toluca",
      "calibración de transmisores de presión",
      "calibración de barómetros",
      "calibración de vacuómetros",
    ],
    intro:
      "Calibramos manómetros de presión relativa hasta 135 MPa, presión diferencial desde 5 Pa, barómetros, vacuómetros y transmisores, por comparación directa y con acreditación ema P-51 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Manómetros de presión relativa", note: "Hasta 135 MPa" },
      { name: "Manómetros de presión diferencial", note: "Desde 5 Pa" },
      { name: "Barómetros (presión absoluta)", note: "Hasta 110 kPa" },
      { name: "Transmisores de presión relativa y absoluta", note: "Con señal de salida eléctrica" },
      { name: "Vacuómetros", note: "Por comparación directa" },
      { name: "Manómetros asociados a esfigmomanómetros", note: "Hasta 40 kPa" },
    ],
    why: "Un manómetro trabaja con vibración, pulsaciones y sobrepresiones que deforman su elemento sensor. Cuando la lectura se corre, el riesgo es doble: de seguridad en la línea y de calidad en el proceso. En áreas limpias, la presión diferencial es además la evidencia de que el aire fluye en el sentido correcto.",
    prepare: [
      "Intervalo de medición y unidad (psi, bar, kPa, MPa)",
      "Clase de exactitud y tipo de conexión",
      "Fluido con el que trabaja el instrumento",
      "Cantidad de instrumentos y si van en sitio o en laboratorio",
    ],
    faqs: [
      {
        q: "¿Hasta qué presión calibran manómetros?",
        a: "Manómetros de presión relativa hasta 135 MPa, presión diferencial desde 5 Pa y barómetros de presión absoluta hasta 110 kPa, dentro de la acreditación P-51.",
      },
      {
        q: "¿Calibran los manómetros diferenciales de cuartos limpios?",
        a: "Sí. El alcance cubre manómetros de presión diferencial desde 5 Pa, el tipo de instrumento que vigila la cascada de presiones entre áreas.",
      },
      {
        q: "¿Cuánto cuesta calibrar un manómetro?",
        a: "Depende del intervalo, la exactitud, la cantidad de instrumentos y si el servicio es en sitio o en laboratorio. La cotización no tiene costo: mándanos esos datos y te la preparamos.",
      },
      {
        q: "¿Calibran transmisores de presión con salida eléctrica?",
        a: "Sí, transmisores de presión relativa y absoluta con señal de salida eléctrica, por comparación directa.",
      },
    ],
    services: ["calibracion", "calibracion-en-sitio"],
    articles: ["como-leer-un-certificado-de-calibracion", "diferencia-calibracion-verificacion-ajuste"],
  },
  {
    slug: "masa",
    code: "M-77",
    since: 2010,
    h1: "Calibración de balanzas, básculas y pesas patrón",
    title: "Calibración de balanzas y pesas acreditada",
    description:
      "Calibración acreditada ema M-77 de balanzas y básculas de 5 g a 1 000 kg, y de pesas clase M1 o inferior de 1 mg a 20 kg. Cotización sin costo.",
    keywords: [
      "calibración de balanzas",
      "calibración de básculas",
      "calibración de pesas patrón",
      "calibración de balanzas Toluca",
      "calibración de balanzas acreditada",
    ],
    intro:
      "Calibramos instrumentos para pesar de 5 g a 1 000 kg y pesas patrón clase M1 o inferior de 1 mg a 20 kg, con acreditación ema M-77 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Balanzas y básculas", note: "De 5 g a 1 000 kg, por comparación directa contra patrones" },
      { name: "Pesas patrón clase M1 o inferior", note: "De 1 mg a 20 kg, doble sustitución ABBA" },
      { name: "Objetos sólidos no normalizados (OSNN)", note: "Por sustitución simple BA" },
    ],
    why: "Una balanza responde a su entorno: nivelación, corrientes de aire, temperatura e incluso al lugar donde está instalada. Por eso su calibración se interpreta mejor cuando se hace en las condiciones en que trabaja, y por eso moverla de sitio es motivo para volver a comprobarla.",
    prepare: [
      "Alcance máximo y división mínima de la balanza",
      "Marca, modelo y lugar donde está instalada",
      "Para pesas: valor nominal, clase y cantidad",
      "Intervalo real en el que pesas",
    ],
    faqs: [
      {
        q: "¿Qué capacidad de balanzas calibran?",
        a: "Instrumentos para pesar desde 5 g hasta 1 000 kg, dentro de la acreditación M-77.",
      },
      {
        q: "¿Qué clase de pesas patrón calibran?",
        a: "Pesas clase M1 o inferior, de 1 mg a 20 kg. Las clases superiores a M1 (E1, E2, F1 y F2) no están dentro del alcance acreditado.",
      },
      {
        q: "¿La balanza se calibra en mi planta o la envío?",
        a: "Se puede coordinar en sitio. En balanzas suele ser lo más conveniente, porque se evalúan en el lugar y las condiciones donde realmente se usan.",
      },
      {
        q: "Moví la balanza de lugar, ¿hay que calibrarla otra vez?",
        a: "Conviene al menos comprobarla antes de usarla. La aceleración de la gravedad, la nivelación y el ambiente cambian con la ubicación y afectan la lectura. Si la comprobación no cumple tus criterios, corresponde ajustar y calibrar.",
      },
    ],
    services: ["calibracion", "calibracion-en-sitio"],
    articles: ["cada-cuanto-calibrar-un-instrumento", "diferencia-calibracion-verificacion-ajuste"],
  },
  {
    slug: "humedad",
    code: "H-11",
    since: 2010,
    h1: "Calibración de higrómetros y sensores de humedad",
    title: "Calibración de higrómetros y humedad acreditada",
    description:
      "Calibración acreditada ema H-11 de higrómetros, termohigrómetros y sensores de humedad y punto de rocío, resistivos y capacitivos. Partner de Vaisala.",
    keywords: [
      "calibración de higrómetros",
      "calibración de termohigrómetros",
      "calibración de sensores de humedad",
      "calibración punto de rocío",
      "calibración Vaisala México",
    ],
    intro:
      "Calibramos higrómetros y sensores de humedad y de punto de rocío, resistivos y capacitivos, por comparación directa y por el método de dos presiones, con acreditación ema H-11 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Higrómetros", note: "Por comparación directa y método de dos presiones" },
      { name: "Sensores de humedad capacitivos", note: "Incluidos en el alcance" },
      { name: "Sensores de humedad resistivos", note: "Incluidos en el alcance" },
      { name: "Sensores de punto de rocío", note: "Resistivos y capacitivos" },
    ],
    why: "Los sensores de humedad son de los que más derivan: el polvo, los solventes y la condensación alteran su elemento sensible. En almacenes de medicamentos, laboratorios y cámaras climáticas, un higrómetro corrido significa registros que no reflejan lo que vivió el producto.",
    prepare: [
      "Marca, modelo y tipo de sensor",
      "Intervalo de humedad y temperatura en que trabaja",
      "Si es parte de un sistema de monitoreo continuo",
      "Si es equipo Vaisala y sigue en garantía",
    ],
    faqs: [
      {
        q: "¿Calibran equipos de humedad Vaisala?",
        a: "Sí. SICAMET es partner de servicio de Vaisala en México, con calibración, reemplazo de sensores y atención de garantías.",
      },
      {
        q: "¿Qué es el método de dos presiones?",
        a: "Es una forma de generar humedad de referencia: se satura aire a una presión conocida y se expande a otra. Con las presiones y temperaturas medidas se calcula la humedad relativa generada, que sirve como referencia para calibrar.",
      },
      {
        q: "¿Se puede calibrar un sistema de monitoreo sin detenerlo?",
        a: "Ofrecemos calibración en sitio, pensada para instrumentos de sistemas de monitoreo continuo en los que detener la operación no es opción. La logística se acuerda en la cotización.",
      },
    ],
    services: ["vaisala", "mapeo-termico", "calibracion-en-sitio"],
    articles: ["mapeo-termico-almacenes-nom-059", "cada-cuanto-calibrar-un-instrumento"],
  },
  {
    slug: "flujo",
    code: "FL-20",
    since: 2010,
    h1: "Calibración de anemómetros y medidores de flujo",
    title: "Calibración de anemómetros y flujo acreditada",
    description:
      "Calibración acreditada ema FL-20 de anemómetros de veleta y de filamento, rotámetros y medidores de caudal de desplazamiento positivo y de burbuja.",
    keywords: [
      "calibración de anemómetros",
      "calibración de rotámetros",
      "calibración de medidores de flujo",
      "calibración de caudalímetros",
    ],
    intro:
      "Calibramos anemómetros de veleta y de filamento, y medidores de caudal de desplazamiento positivo, rotámetros y de burbuja, por comparación dinámica y con acreditación ema FL-20 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Anemómetros de veleta", note: "Velocidad de aire" },
      { name: "Anemómetros de filamento (hilo caliente)", note: "Velocidad de aire" },
      { name: "Rotámetros", note: "Medición de caudal" },
      { name: "Medidores de desplazamiento positivo", note: "Medición de caudal" },
      { name: "Medidores de burbuja", note: "Medición de caudal" },
    ],
    why: "La velocidad y el caudal de aire sostienen la clasificación de un área limpia, la extracción de una campana o la dosificación de un gas. Son mediciones sensibles a la suciedad y al desgaste mecánico, así que un anemómetro que parece funcionar puede estar leyendo de menos.",
    prepare: [
      "Tipo de medidor, marca y modelo",
      "Intervalo de velocidad o caudal de trabajo",
      "Fluido con el que mide",
      "Condiciones de presión y temperatura de uso",
    ],
    faqs: [
      {
        q: "¿Calibran anemómetros de hilo caliente?",
        a: "Sí. El alcance acreditado FL-20 cubre medidores de velocidad tipo veleta y tipo filamento.",
      },
      {
        q: "¿Qué tipos de medidor de caudal calibran?",
        a: "Medidores de desplazamiento positivo, rotámetros y medidores de burbuja, por comparación dinámica.",
      },
      {
        q: "¿Qué datos necesitan para cotizar un rotámetro?",
        a: "Marca, modelo, intervalo de caudal, fluido y condiciones de presión y temperatura. La lectura de un rotámetro depende del fluido y de sus condiciones, por eso los pedimos desde el inicio.",
      },
    ],
    services: ["calibracion", "calificacion"],
    articles: ["como-leer-un-certificado-de-calibracion", "cada-cuanto-calibrar-un-instrumento"],
  },
  {
    slug: "fuerza",
    code: "F-44",
    since: 2010,
    h1: "Calibración de durómetros farmacéuticos y equipos de fuerza",
    title: "Calibración de durómetros y equipos de fuerza",
    description:
      "Calibración acreditada ema F-44 de durómetros farmacéuticos, máquinas de tracción y compresión, transductores de fuerza y celdas de carga.",
    keywords: [
      "calibración de durómetros farmacéuticos",
      "calibración de durómetro para tabletas",
      "calibración de celdas de carga",
      "calibración de máquinas de ensayo tracción compresión",
    ],
    intro:
      "Calibramos durómetros farmacéuticos, máquinas e instrumentos de medición de fuerza en tracción y compresión, transductores y celdas de carga para dinamómetro vehicular, por comparación directa y con acreditación ema F-44 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Durómetros farmacéuticos", note: "Dureza o resistencia a la ruptura de tabletas" },
      { name: "Máquinas de medición de fuerza", note: "Tracción y/o compresión" },
      { name: "Instrumentos de medición de fuerza", note: "Compresión y/o tracción" },
      { name: "Transductores de fuerza", note: "Tracción y/o compresión" },
      { name: "Celdas de carga para dinamómetro vehicular", note: "Tracción y/o compresión" },
    ],
    why: "En farmacia, la fuerza de ruptura de una tableta es un control de proceso: se relaciona con cómo se maneja, se empaca y se desintegra. En ensayos mecánicos, la fuerza es el resultado mismo. En ambos casos, una celda de carga fatigada cambia el dictamen sin dar aviso.",
    prepare: [
      "Tipo de equipo, marca y modelo",
      "Capacidad máxima y unidad (N, kN, kgf)",
      "Dirección de uso: tracción, compresión o ambas",
      "Ubicación del equipo y acceso para patrones",
    ],
    faqs: [
      {
        q: "¿Calibran durómetros para tabletas?",
        a: "Sí. Los durómetros farmacéuticos están incluidos de forma expresa en el alcance acreditado F-44.",
      },
      {
        q: "¿Calibran en tracción y en compresión?",
        a: "Sí. El alcance cubre máquinas, instrumentos y transductores de fuerza en tracción y/o compresión, por comparación directa.",
      },
      {
        q: "¿Calibran durómetros Rockwell o Brinell para metales?",
        a: "No están en el alcance F-44, que se refiere a durómetros farmacéuticos. Si tienes otro tipo de durómetro, escríbenos para orientarte.",
      },
    ],
    services: ["calibracion", "calibracion-en-sitio"],
    articles: ["cada-cuanto-calibrar-un-instrumento", "como-leer-un-certificado-de-calibracion"],
  },
  {
    slug: "volumen",
    code: "V-40",
    since: 2010,
    h1: "Calibración de micropipetas y material volumétrico",
    title: "Calibración de pipetas y material volumétrico",
    description:
      "Calibración acreditada ema V-40 de material volumétrico de 20 µL a 15 L: micro, pequeños y medianos volúmenes. Laboratorio en Toluca, servicio nacional.",
    keywords: [
      "calibración de micropipetas",
      "calibración de pipetas",
      "calibración de material volumétrico",
      "calibración de matraces",
    ],
    intro:
      "Calibramos material volumétrico de micro, pequeños y medianos volúmenes, de 20 µL a 15 L, con acreditación ema V-40 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Material de micro volúmenes", note: "Desde 20 µL" },
      { name: "Material de pequeños volúmenes", note: "Dentro del alcance de 20 µL a 15 L" },
      { name: "Material de medianos volúmenes", note: "Hasta 15 L" },
    ],
    why: "En un laboratorio analítico, el error de volumen se multiplica en cada dilución y llega intacto al resultado final. El material de vidrio cambia con el uso y el lavado, y los instrumentos de pistón se desgastan en sellos y émbolos, aunque a la vista funcionen igual.",
    prepare: [
      "Tipo de material y volumen nominal",
      "Volúmenes en los que lo usas, si es variable",
      "Cantidad de piezas y su identificación",
      "Material limpio, seco y descontaminado",
    ],
    faqs: [
      {
        q: "¿Qué volúmenes calibran?",
        a: "Material volumétrico desde 20 µL hasta 15 L, dentro de la acreditación V-40.",
      },
      {
        q: "¿Calibran micropipetas de menos de 20 µL?",
        a: "El alcance acreditado empieza en 20 µL. Los volúmenes menores quedan fuera de la acreditación V-40.",
      },
      {
        q: "¿Cómo envío mi material volumétrico?",
        a: "Limpio, seco, descontaminado, identificado y con empaque que lo proteja de golpes. Antes de enviarlo, escríbenos para registrar el servicio y confirmar la recepción.",
      },
    ],
    services: ["calibracion"],
    articles: ["diferencia-calibracion-verificacion-ajuste", "como-leer-un-certificado-de-calibracion"],
  },
  {
    slug: "optica",
    code: "OP-21",
    since: 2010,
    h1: "Calibración de luxómetros y medidores de iluminancia",
    title: "Calibración de luxómetros acreditada ema",
    description:
      "Calibración acreditada ema OP-21 de luxómetros (medidores de iluminancia o fotómetros) por comparación directa con iluminante tipo A. Cotiza sin costo.",
    keywords: [
      "calibración de luxómetros",
      "calibración de fotómetros",
      "calibración de medidores de iluminancia",
      "luxómetro NOM-025-STPS",
    ],
    intro:
      "Calibramos medidores de iluminancia, conocidos como luxómetros o fotómetros, por comparación directa con un iluminante tipo A y con acreditación ema OP-21 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Luxómetros", note: "Medidores de iluminancia" },
      { name: "Fotómetros", note: "Por comparación directa con iluminante tipo A" },
    ],
    why: "El luxómetro respalda los estudios de iluminación en centros de trabajo y áreas de inspección visual. Su detector envejece con la exposición a la luz, así que la lectura tiende a moverse aunque el equipo se use poco.",
    prepare: [
      "Marca y modelo del luxómetro",
      "Intervalo de iluminancia en el que lo usas (lux)",
      "Tipo de luz que mides con más frecuencia",
      "Fecha de la última calibración, si la tienes",
    ],
    faqs: [
      {
        q: "¿Qué es un iluminante tipo A?",
        a: "Es una fuente de luz de referencia definida por la CIE que representa la luz de una lámpara incandescente de filamento de tungsteno, a unos 2 856 K. Se usa como condición común para calibrar medidores de iluminancia.",
      },
      {
        q: "¿La calibración sirve si mido iluminación LED?",
        a: "Sí, pero con un matiz: el iluminante A y los LED tienen espectros distintos, y la respuesta de cada luxómetro puede variar entre ambos. Conviene tomarlo en cuenta al evaluar la incertidumbre de tus mediciones.",
      },
      {
        q: "¿Luxómetro y medidor de iluminancia son lo mismo?",
        a: "Sí. «Luxómetro» es el nombre común del medidor de iluminancia, que expresa su lectura en lux.",
      },
    ],
    services: ["calibracion"],
    articles: ["cada-cuanto-calibrar-un-instrumento", "como-leer-un-certificado-de-calibracion"],
  },
  {
    slug: "electrica",
    code: "E-111",
    since: 2010,
    h1: "Calibración de registradores y controladores de temperatura",
    title: "Calibración de registradores y controladores",
    description:
      "Calibración acreditada ema E-111 por simulación eléctrica de registradores, controladores y transmisores de temperatura para termopar y RTD de platino.",
    keywords: [
      "calibración de registradores de temperatura",
      "calibración de controladores de temperatura",
      "calibración por simulación eléctrica",
      "calibración de transmisores de temperatura",
    ],
    intro:
      "Calibramos registradores, controladores y transmisores de temperatura por simulación de la señal de termopares y termómetros de resistencia de platino, por comparación directa y con acreditación ema E-111 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Registradores de temperatura", note: "Entrada de termopar o RTD de platino" },
      { name: "Controladores de temperatura", note: "Entrada de termopar o RTD de platino" },
      { name: "Transmisores de temperatura", note: "Actuados por señal eléctrica del sensor" },
    ],
    why: "La lectura que ves en pantalla depende de dos piezas: el sensor y el instrumento que interpreta su señal. La simulación eléctrica evalúa la segunda. Calibrar solo una de las dos deja fuera parte del error total del lazo de medición.",
    prepare: [
      "Marca y modelo del registrador, controlador o transmisor",
      "Tipo de entrada (termopar K, J, T…; RTD Pt100)",
      "Número de canales",
      "Intervalo de temperatura configurado",
    ],
    faqs: [
      {
        q: "¿Qué es calibrar por simulación eléctrica?",
        a: "En lugar de calentar el sensor, se inyecta al instrumento la señal eléctrica que produciría el sensor a cada temperatura y se compara la lectura con el valor de referencia.",
      },
      {
        q: "¿La simulación sustituye la calibración del sensor?",
        a: "No. La simulación evalúa el instrumento que lee la señal. El sensor (termopar o RTD) se calibra aparte, con la acreditación T-56 de temperatura. Para conocer el error del conjunto hay que considerar ambos.",
      },
      {
        q: "¿Calibran multímetros o pinzas amperimétricas?",
        a: "El alcance acreditado E-111 se limita a instrumentos de temperatura que trabajan con señal de termopar o RTD de platino. Los multímetros y pinzas no están incluidos.",
      },
    ],
    services: ["calibracion", "calibracion-en-sitio"],
    articles: ["diferencia-calibracion-verificacion-ajuste", "cada-cuanto-calibrar-un-instrumento"],
  },
  {
    slug: "dimensional",
    code: "D-145",
    since: 2017,
    h1: "Medición dimensional de dinamómetros vehiculares",
    title: "Calibración dimensional de dinamómetros",
    description:
      "Acreditación ema D-145: dimensionamiento geométrico de diámetros, longitudes y brazos de palanca de dinamómetros vehiculares por método trigonométrico.",
    keywords: [
      "calibración de dinamómetros vehiculares",
      "calibración dimensional dinamómetro",
      "verificentro dinamómetro calibración",
    ],
    intro:
      "Determinamos diámetros, longitudes y brazos de palanca de dinamómetros vehiculares por método trigonométrico, con acreditación ema D-145 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Diámetros de rodillos", note: "Método trigonométrico" },
      { name: "Longitudes", note: "Método trigonométrico" },
      { name: "Brazos de palanca", note: "Método trigonométrico" },
    ],
    why: "En un dinamómetro de chasis, la velocidad y la fuerza se calculan a partir de la geometría: el diámetro del rodillo y la longitud del brazo. Si esas dimensiones están mal determinadas, el error se traslada a todas las pruebas.",
    prepare: [
      "Marca y modelo del dinamómetro",
      "Dimensiones nominales de rodillos y brazo",
      "Ubicación y horarios disponibles del equipo",
      "Si también requieres fuerza e inercia",
    ],
    faqs: [
      {
        q: "¿Calibran vernieres, micrómetros o calibradores?",
        a: "No dentro de esta acreditación. El alcance D-145 se refiere al dimensionamiento geométrico de dinamómetros vehiculares.",
      },
      {
        q: "¿Pueden calibrar el dinamómetro completo?",
        a: "Se combinan tres acreditaciones: D-145 para las dimensiones, F-44 para la celda de carga y AE-18 para inercia equivalente, pérdidas parásitas, potencia al freno y velocidad lineal.",
      },
    ],
    services: ["calibracion", "calibracion-en-sitio"],
    articles: ["como-leer-un-certificado-de-calibracion"],
  },
  {
    slug: "analizadores-especificos",
    code: "AE-18",
    since: 2017,
    h1: "Calibración de dinamómetros vehiculares",
    title: "Calibración de dinamómetros vehiculares",
    description:
      "Calibración acreditada ema AE-18 de dinamómetros vehiculares: inercia equivalente, pérdidas parásitas, potencia al freno y velocidad lineal.",
    keywords: [
      "calibración de dinamómetros vehiculares",
      "inercia equivalente",
      "pérdidas parásitas dinamómetro",
      "potencia al freno",
    ],
    intro:
      "Calibramos dinamómetros vehiculares para determinar inercia equivalente, pérdidas parásitas, potencia al freno y velocidad lineal, por medición directa y con acreditación ema AE-18 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Inercia equivalente", note: "Medición directa" },
      { name: "Pérdidas parásitas", note: "Medición directa" },
      { name: "Potencia al freno", note: "Medición directa" },
      { name: "Velocidad lineal", note: "Medición directa" },
    ],
    why: "El dinamómetro simula en el laboratorio la carga que el vehículo tendría en el camino. Si la inercia o las pérdidas por fricción no están bien caracterizadas, el vehículo se prueba con una carga distinta a la prevista y los resultados dejan de ser comparables.",
    prepare: [
      "Marca, modelo y configuración del dinamómetro",
      "Intervalo de velocidad y potencia",
      "Inercia nominal",
      "Ubicación y ventana de paro disponible",
    ],
    faqs: [
      {
        q: "¿Qué parámetros del dinamómetro calibran?",
        a: "Inercia equivalente, pérdidas parásitas, potencia al freno y velocidad lineal, por medición directa, con la acreditación AE-18.",
      },
      {
        q: "¿También calibran la celda de carga del dinamómetro?",
        a: "Sí, con la acreditación F-44 de Fuerza, en tracción y/o compresión. Las dimensiones de rodillos y brazo se cubren con la acreditación D-145.",
      },
    ],
    services: ["calibracion", "calibracion-en-sitio"],
    articles: ["como-leer-un-certificado-de-calibracion"],
  },
  {
    slug: "mediciones-especiales",
    code: "ME-01",
    since: 2013,
    h1: "Calificación de autoclaves, incubadoras y cámaras climáticas",
    title: "Calificación de equipos térmicos acreditada",
    description:
      "Calificación acreditada ema ME-01 (DQ, IQ, OQ, PQ) de autoclaves, incubadoras, estufas, refrigeradores, almacenes, cámaras climáticas y ultracongeladores.",
    keywords: [
      "calificación de autoclaves",
      "calificación de incubadoras",
      "calificación de cámaras climáticas",
      "calificación de ultracongeladores",
      "calificación DQ IQ OQ PQ",
    ],
    intro:
      "Calificamos medios isotermos e instrumentación analítica en sus etapas de diseño, instalación, operación y desempeño, con acreditación ema ME-01 bajo ISO/IEC 17025:2017.",
    instruments: [
      { name: "Autoclaves", note: "Calificación y/o caracterización metrológica" },
      { name: "Estufas e incubadoras", note: "Calificación y/o caracterización metrológica" },
      { name: "Refrigeradores y ultracongeladores", note: "Calificación y/o caracterización metrológica" },
      { name: "Cámaras climáticas", note: "Calificación y/o caracterización metrológica" },
      { name: "Almacenes", note: "Calificación y/o caracterización metrológica" },
      { name: "Instrumentación analítica", note: "Calificación por etapas" },
    ],
    why: "La pantalla de una incubadora muestra la temperatura en un punto; la calificación demuestra qué ocurre en todo el volumen útil, con carga y en uso normal. Es la evidencia documentada que pide la industria regulada antes de confiarle producto al equipo.",
    prepare: [
      "Tipo de equipo, marca, modelo y volumen útil",
      "Temperaturas de operación y tolerancias",
      "Etapas que necesitas (DQ, IQ, OQ, PQ)",
      "Patrón de carga habitual",
    ],
    faqs: [
      {
        q: "¿Qué significan DQ, IQ, OQ y PQ?",
        a: "Son las cuatro etapas de la calificación: diseño (DQ), instalación (IQ), operación (OQ) y desempeño (PQ). Se ejecutan en ese orden y cada una debe concluir satisfactoriamente antes de pasar a la siguiente.",
      },
      {
        q: "¿Qué equipos pueden calificar?",
        a: "Estufas, incubadoras, autoclaves, almacenes, refrigeradores, cámaras climáticas, ultracongeladores e instrumentación analítica, dentro de la acreditación ME-01.",
      },
      {
        q: "¿Calificar es lo mismo que calibrar?",
        a: "No. Calibrar compara un instrumento de medición contra un patrón. Calificar demuestra, con evidencia documentada, que un equipo o área funciona como debe. La calificación se apoya en instrumentos calibrados.",
      },
    ],
    services: ["calificacion", "calificacion-de-autoclaves", "mapeo-termico", "red-de-frio"],
    articles: ["calificacion-dq-iq-oq-pq", "mapeo-termico-almacenes-nom-059"],
  },
];

/** Une la página con su acreditación oficial. Falla en el build si no existe. */
export function accreditationOf(m: Magnitude): Accreditation {
  const a = accreditations.find((x) => x.code === m.code);
  if (!a) throw new Error(`Magnitud ${m.slug}: no existe la clave ${m.code}`);
  return a;
}

export const magnitudeBySlug = (slug: string) =>
  magnitudes.find((m) => m.slug === slug);

/** Ruta de la página de una clave ema (p. ej. "P-51"). */
export function magnitudePath(code: string): string {
  const m = magnitudes.find((x) => x.code === code);
  return m ? `/acreditaciones/${m.slug}` : "/acreditaciones";
}
