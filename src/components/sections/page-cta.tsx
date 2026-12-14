import { Container } from "@/components/ui/container";
import { FancyButton } from "@/components/ui/fancy-button";
import { WhatsappGlyph } from "@/components/ui/whatsapp-glyph";
import { site, whatsappUrl } from "@/lib/content";

/** Ruta al formulario con el asunto ya escrito (lo lee `LeadForm`). */
export const quoteHref = (subject: string) =>
  `/contacto?asunto=${encodeURIComponent(subject)}`;

/** Cierre de las páginas de servicio, magnitud y artículo. */
export function PageCta({
  subject,
  title = "Cotiza sin costo",
  text = "Cuéntanos qué equipo tienes y en qué intervalo lo usas. Te respondemos con una propuesta a la medida.",
}: {
  /** Tema con el que llega el contacto: «Calibración de manómetros». */
  subject: string;
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-12">
      <Container>
        <div
          data-reveal
          className="flex flex-col items-start gap-6 rounded-[2rem] border border-border bg-card-soft p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-4">
            <FancyButton href={quoteHref(subject)} label="Solicitar cotización" />
            <a
              href={whatsappUrl(`Hola SICAMET, me interesa: ${subject}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold hover:text-brand"
            >
              <WhatsappGlyph className="h-5 w-5 text-[#25D366]" />
              {site.whatsappDisplay}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
