import {
  accreditations,
  certificatesPortal,
  contacts,
  faqs,
  services,
  site,
} from "@/lib/content";

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

/** Teléfono de México en formato E.164 (+52 + 10 dígitos). */
const e164 = (p: string) => `+52${p.replace(/\D/g, "")}`;

/** Inserta un bloque JSON-LD de forma segura. */
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Organización + LocalBusiness (clave para SEO local / AEO / GEO). */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.legalName,
    alternateName: site.name,
    legalName: site.legalName,
    slogan: site.tagline,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/sicamet-logo-dark.png`,
      caption: site.name,
    },
    image: `${site.url}/opengraph-image`,
    email: site.email,
    foundingDate: String(site.foundedYear),
    description: site.description,
    telephone: site.phones.map(e164),
    priceRange: "$$",
    currenciesAccepted: "MXN",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.neighborhood}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "MX",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.address.geo.lat,
      longitude: site.address.geo.lng,
    },
    hasMap: site.address.mapsUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    // Un ContactPoint por departamento: así un motor de respuesta puede dirigir
    // "a quién le escribo por un tema técnico" al correo correcto.
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: e164(site.phones[0]),
        email: site.email,
        contactType: "customer service",
        areaServed: "MX",
        availableLanguage: ["es"],
      },
      ...contacts.map((c) => ({
        "@type": "ContactPoint",
        name: c.name,
        email: c.email,
        contactType: c.role,
        areaServed: "MX",
        availableLanguage: ["es"],
      })),
    ],
    areaServed: { "@type": "Country", name: "México" },
    sameAs: [site.social.facebook, site.social.linkedin],
    award: "Reconocimiento al Compromiso con la Acreditación (ema, a.c.)",
    // Credencial de acreditación — señal fuerte para GEO/AEO (hecho citable).
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Acreditación",
      name: "ISO/IEC 17025:2017",
      recognizedBy: {
        "@type": "Organization",
        name: "entidad mexicana de acreditación, a.c. (ema)",
        url: "https://www.ema.org.mx",
      },
    },
    knowsAbout: [
      "Calibración",
      "Metrología",
      "ISO/IEC 17025",
      "Calificación de equipos",
      "Mapeo térmico",
      "Calibración acreditada",
      "Trazabilidad metrológica",
      "Validación de red de frío",
      "ISO 14644 áreas limpias",
      "Buenas Prácticas de Fabricación",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de metrología",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${site.url}/servicios#${s.slug}`,
          name: s.title,
          description: s.short,
        },
      })),
    },
    makesOffer: accreditations.map((a) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        serviceType: "Calibración acreditada",
        name: `Calibración ${a.magnitude} (${a.code})`,
        description: a.detail,
      },
    })),
  };
  return <JsonLd data={data} />;
}

export function WebsiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: site.url,
    name: site.name,
    alternateName: site.legalName,
    description: site.description,
    inLanguage: "es-MX",
    publisher: { "@id": ORG_ID },
  };
  return <JsonLd data={data} />;
}

/** FAQ — clave para AEO (que los motores de respuesta citen a SICAMET). */
export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    inLanguage: "es-MX",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return <JsonLd data={data} />;
}

/** `@id` estable de la migaja de una ruta (lo referencia su WebPage). */
export const breadcrumbId = (path: string) => `${site.url}${path}#breadcrumb`;

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": breadcrumbId(items[items.length - 1].href),
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.href}`,
    })),
  };
  return <JsonLd data={data} />;
}

/**
 * Ficha de la PÁGINA (no del negocio). Enlaza cada URL con la organización y el
 * sitio (`isPartOf` / `about`), que es lo que permite a Google y a los motores
 * de respuesta entender que /servicios y /acreditaciones son partes de una misma
 * entidad y no siete negocios sueltos.
 */
export function WebPageJsonLd({
  type = "WebPage",
  path,
  name,
  description,
  breadcrumb,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  path: string;
  name: string;
  description: string;
  breadcrumb?: { name: string; href: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${site.url}${path}#webpage`,
    url: `${site.url}${path}`,
    name,
    description,
    inLanguage: "es-MX",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(breadcrumb ? { breadcrumb: { "@id": breadcrumbId(breadcrumb[breadcrumb.length - 1].href) } } : {}),
  };
  return <JsonLd data={data} />;
}

/** Un `Service` completo por servicio (rich result de servicios + AEO). */
export function ServicesJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site.url}/servicios#lista`,
    name: "Servicios de SICAMET",
    numberOfItems: services.length,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        "@id": `${site.url}/servicios#${s.slug}`,
        name: s.title,
        description: s.description,
        serviceType: s.title,
        url: `${site.url}/servicios#${s.slug}`,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "México" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${site.url}/contacto`,
          servicePhone: e164(site.phones[0]),
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Alcance de ${s.title}`,
          itemListElement: s.bullets.map((b) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: b },
          })),
        },
      },
    })),
  };
  return <JsonLd data={data} />;
}

/**
 * Las 12 acreditaciones como lista, cada una con su certificado en PDF.
 * Es el bloque que un motor de respuesta necesita para contestar "puede SICAMET
 * calibrar X" con la clave ema y el alcance textual, no con una aproximación.
 */
export function AccreditationsJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site.url}/acreditaciones#lista`,
    name: "Alcances de acreditación de SICAMET (ema, a.c.)",
    numberOfItems: accreditations.length,
    itemListElement: accreditations.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        "@id": `${site.url}/acreditaciones#${a.code}`,
        name: `Calibración acreditada — ${a.magnitude}`,
        alternateName: a.code,
        serviceType: "Calibración acreditada ISO/IEC 17025",
        description: a.detail,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "México" },
        subjectOf: {
          "@type": "DigitalDocument",
          name: `Certificado de acreditación ${a.code}`,
          url: `${site.url}${a.pdf}`,
          encodingFormat: "application/pdf",
        },
      },
    })),
  };
  return <JsonLd data={data} />;
}

/** Portal de certificados como aplicación web del cliente. */
export function CertificatesPortalJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${certificatesPortal.url}/#app`,
    name: "Portal de Certificados SICAMET",
    url: certificatesPortal.url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web (PC, tablet y móvil)",
    inLanguage: "es-MX",
    provider: { "@id": ORG_ID },
    featureList: [...certificatesPortal.features],
    offers: { "@type": "Offer", price: "0", priceCurrency: "MXN" },
  };
  return <JsonLd data={data} />;
}

/**
 * El proceso de servicio como `HowTo`. Google retiró el rich result, pero sigue
 * siendo de lo mejor que lee un LLM para responder "cómo es trabajar con
 * SICAMET" en pasos ordenados y correctos.
 */
export function ProcessHowToJsonLd({
  steps,
}: {
  steps: { title: string; text: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${site.url}/#proceso`,
    name: "Cómo es un servicio de calibración o calificación con SICAMET",
    description:
      "Proceso de cuatro etapas (diagnóstico, planeación, ejecución y certificación) con el que SICAMET asegura cumplimiento normativo y trazabilidad.",
    inLanguage: "es-MX",
    totalTime: "P10D",
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.text,
      url: `${site.url}/#proceso`,
    })),
  };
  return <JsonLd data={data} />;
}
