import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { ClientsMarquee } from "@/components/sections/clients-marquee";
import { GuideSection } from "@/components/sections/guide-section";
import { MagnitudesSection } from "@/components/sections/magnitudes-section";
import { ProcessSection } from "@/components/sections/process-section";
import { CertificadosSection } from "@/components/sections/certificados-section";
import { VaisalaSection } from "@/components/sections/vaisala-section";
import { FaqSection } from "@/components/sections/faq-section";
import {
  FaqJsonLd,
  ProcessHowToJsonLd,
  WebPageJsonLd,
} from "@/components/seo/json-ld";
import { processSteps, site } from "@/lib/content";

// La portada usa el título por defecto del layout, pero necesita su canonical
// propio; sin él heredaba "/" del layout, que es correcto por casualidad y deja
// de serlo en cuanto alguien cambie el layout.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ClientsMarquee />
      <GuideSection />
      <VaisalaSection />
      <MagnitudesSection />
      <ProcessSection />
      <CertificadosSection />
      <FaqSection />

      <WebPageJsonLd
        path="/"
        name={`${site.name} | Laboratorio de Metrología y Calibración ISO/IEC 17025`}
        description={site.description}
      />
      <FaqJsonLd />
      <ProcessHowToJsonLd
        steps={processSteps.map((s) => ({ title: s.title, text: s.text }))}
      />
    </>
  );
}
