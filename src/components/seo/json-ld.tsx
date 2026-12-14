import {
  accreditations,
  certificatesPortal,
  contacts,
  faqs,
  services,
  site,
  type Faq,
} from "@/lib/content";
import type { Article } from "@/lib/articles";
import { magnitudePath } from "@/lib/magnitudes";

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
    sameAs: [site.social.facebook, site.social.linkedin, ...site.profiles],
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
          "@id": `${site.url}/servicios/${s.slug}#servicio`,
          name: s.title,
          description: s.short,
          url: `${site.url}/servicios/${s.slug}`,
        },
      })),
    },
    makesOffer: accreditations.map((a) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        serviceType: "Calibración acreditada",
        "@id": `${site.url}${magnitudePath(a.code)}#servicio`,
        name: `Calibración ${a.magnitude} (${a.code})`,
        description: a.detail,
        url: `${site.url}${magnitudePath(a.code)}`,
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
export function FaqJsonLd({
  items = faqs,
  path = "/",
}: {
  items?: Faq[];
  path?: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}${path}#faq`,
    inLanguage: "es-MX",
    mainEntity: items.map((f) => ({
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
        "@id": `${site.url}/servicios/${s.slug}#servicio`,
        name: s.title,
        description: s.description,
        serviceType: s.title,
        url: `${site.url}/servicios/${s.slug}`,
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
        "@id": `${site.url}${magnitudePath(a.code)}#servicio`,
        url: `${site.url}${magnitudePath(a.code)}`,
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

/** Ficha `Service` de una página de servicio o de magnitud. */
export function ServiceJsonLd({
  path,
  name,
  description,
  serviceType,
  includes,
  image,
  pdf,
}: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  includes: string[];
  image?: string;
  /** Certificado de acreditación, si la página es de una magnitud. */
  pdf?: { code: string; url: string };
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${path}#servicio`,
    name,
    description,
    serviceType,
    url: `${site.url}${path}`,
    ...(image ? { image: `${site.url}${image}` } : {}),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "México" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${site.url}/contacto`,
      servicePhone: e164(site.phones[0]),
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Alcance: ${name}`,
      itemListElement: includes.map((i) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: i },
      })),
    },
    ...(pdf
      ? {
          subjectOf: {
            "@type": "DigitalDocument",
            name: `Certificado de acreditación ${pdf.code}`,
            url: `${site.url}${pdf.url}`,
            encodingFormat: "application/pdf",
          },
        }
      : {}),
  };
  return <JsonLd data={data} />;
}

/**
 * Artículo del centro de conocimiento. El autor es la organización; la persona
 * que revisa solo aparece si `reviewedBy` está definido (ver lib/articles.ts).
 */
export function ArticleJsonLd({ article }: { article: Article }) {
  const url = `${site.url}/recursos/${article.slug}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${url}#articulo`,
    headline: article.title,
    description: article.description,
    abstract: article.answer,
    articleSection: article.category,
    keywords: article.keywords.join(", "),
    inLanguage: "es-MX",
    datePublished: article.published,
    dateModified: article.updated,
    image: `${site.url}/opengraph-image`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(article.reviewedBy
      ? {
          editor: {
            "@type": "Person",
            name: article.reviewedBy.name,
            jobTitle: article.reviewedBy.role,
            worksFor: { "@id": ORG_ID },
          },
        }
      : {}),
    citation: article.sources.map((s) => ({
      "@type": "CreativeWork",
      name: s.label,
      url: s.url,
    })),
  };
  return <JsonLd data={data} />;
}
