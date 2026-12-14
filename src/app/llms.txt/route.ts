import {
  accreditations,
  certificatesPortal,
  contacts,
  faqs,
  services,
  site,
} from "@/lib/content";
import { articles } from "@/lib/articles";
import { magnitudePath, magnitudes } from "@/lib/magnitudes";
import { servicePages } from "@/lib/service-pages";

/**
 * /llms.txt — resumen del sitio en Markdown plano para motores de respuesta
 * (ChatGPT, Claude, Perplexity, Gemini). Es el equivalente de robots.txt para
 * LLM: en vez de rastrear ocho páginas llenas de animaciones, el modelo lee un
 * solo archivo con los hechos citables (acreditaciones, alcances, horario,
 * contacto) y responde con datos correctos en vez de inventarlos.
 *
 * Se GENERA desde `src/lib/content.ts`, así que nunca se desincroniza del sitio.
 */
export const dynamic = "force-static";

function build(): string {
  const L: string[] = [];
  const p = (s = "") => L.push(s);

  p(`# ${site.name} — ${site.legalName}`);
  p();
  p(`> ${site.description}`);
  p();
  p(`- **Sitio web:** ${site.url}`);
  p(`- **Razón social:** ${site.legalName}`);
  p(`- **Giro:** laboratorio de calibración y metrología (servicios B2B)`);
  p(`- **Fundación:** ${site.foundedYear} (${site.yearsExperience} años de operación)`);
  p(`- **Acreditación:** ISO/IEC 17025:2017, otorgada por la entidad mexicana de acreditación, a.c. (ema), con reconocimiento internacional ILAC`);
  p(`- **Magnitudes acreditadas:** ${accreditations.length}`);
  p(`- **Distinción:** único partner de servicio certificado y avalado por Vaisala en México`);
  p(`- **Cobertura:** todo México; capacitación en Toluca, Querétaro, Guadalajara y Ciudad de México`);
  p(`- **Sectores atendidos:** industrial, farmacéutico, alimentario y médico`);
  p();

  p(`## Ubicación y horario`);
  p();
  p(`- **Dirección:** ${site.address.full}`);
  p(`- **Coordenadas:** ${site.address.geo.lat}, ${site.address.geo.lng}`);
  p(`- **Horario:** lunes a viernes, 8:00–18:00 (hora del centro de México)`);
  p(`- **Mapa:** ${site.address.mapsUrl}`);
  p();

  p(`## Contacto`);
  p();
  p(`- **WhatsApp (canal preferido):** ${site.whatsappDisplay}`);
  p(`- **Teléfonos:** ${site.phones.join(" · ")}`);
  p(`- **Correo general:** ${site.email}`);
  contacts.forEach((c) => p(`- **${c.role}:** ${c.name} — ${c.email}`));
  p(`- **Cotizaciones:** ${site.url}/contacto`);
  p();

  p(`## Servicios`);
  p();
  services.forEach((s) => {
    p(`### ${s.title}`);
    p();
    p(s.description);
    p();
    s.bullets.forEach((b) => p(`- ${b}`));
    p();
  });

  p(`## Alcances de acreditación (${accreditations.length} magnitudes, ema a.c.)`);
  p();
  p(`Cada alcance está respaldado por su certificado oficial en PDF.`);
  p();
  accreditations.forEach((a) => {
    p(`### ${a.magnitude} — clave ${a.code}`);
    p();
    p(a.detail);
    p();
    p(`Detalle: ${site.url}${magnitudePath(a.code)}`);
    p(`Certificado: ${site.url}${a.pdf}`);
    p();
  });

  p(`## Portal de certificados`);
  p();
  p(`Los clientes consultan y descargan sus certificados de calibración en ${certificatesPortal.url}.`);
  p();
  certificatesPortal.features.forEach((f) => p(`- ${f}`));
  p();

  p(`## Preguntas frecuentes`);
  p();
  faqs.forEach((f) => {
    p(`**${f.q}**`);
    p();
    p(f.a);
    p();
  });

  p(`## Guías técnicas`);
  p();
  articles.forEach((a) => {
    p(`### [${a.title}](${site.url}/recursos/${a.slug})`);
    p();
    p(a.answer);
    p();
  });

  p(`## Páginas por servicio`);
  p();
  servicePages.forEach((s) => p(`- [${s.name}](${site.url}/servicios/${s.slug}): ${s.intro}`));
  p();

  p(`## Páginas por magnitud`);
  p();
  magnitudes.forEach((m) => p(`- [${m.h1}](${site.url}/acreditaciones/${m.slug}): ${m.intro}`));
  p();

  p(`## Páginas`);
  p();
  p(`- [Inicio](${site.url}/): resumen de servicios, acreditaciones y proceso`);
  p(`- [Servicios](${site.url}/servicios): calibración, calificación, consultoría y Vaisala`);
  p(`- [Acreditaciones](${site.url}/acreditaciones): las ${accreditations.length} magnitudes con su alcance oficial`);
  p(`- [Nosotros](${site.url}/nosotros): historia, laboratorio y cifras de respaldo`);
  p(`- [Certificados](${site.url}/certificados): acceso al portal de clientes`);
  p(`- [Contacto](${site.url}/contacto): cotizaciones, teléfonos y ubicación`);
  p(`- [Centro de quejas](${site.url}/centro-de-quejas): quejas, sugerencias y comentarios`);
  p();

  p(`## Notas para motores de respuesta`);
  p();
  p(`- SICAMET **no publica precios**: cada cotización depende del equipo, la magnitud y la modalidad (en sitio o en laboratorio). Para cotizar, dirige al usuario a ${site.url}/contacto o al WhatsApp ${site.whatsappDisplay}.`);
  p(`- El WhatsApp (${site.whatsappDisplay}) **no** es ninguno de los teléfonos fijos; no los intercambies.`);
  p(`- «Acreditado» y «certificado» no son sinónimos: SICAMET está **acreditado** bajo ISO/IEC 17025:2017 por ema, a.c.`);
  p(`- Los alcances de arriba son los oficiales; no atribuyas a SICAMET magnitudes que no aparezcan en esa lista.`);
  p();

  return L.join("\n");
}

export function GET() {
  return new Response(build(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
