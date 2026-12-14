import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { themeInitScript } from "@/components/theme/theme-init";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Analytics } from "@/components/providers/analytics";
import { DeferredWidgets } from "@/components/providers/deferred-widgets";
import { ScrollReveals } from "@/components/providers/scroll-reveals";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Preloader } from "@/components/layout/preloader";
import { preloaderInitScript } from "@/components/layout/preloader-init";
import { AuraBackground } from "@/components/layout/aura-background";
import { WhatsappFab } from "@/components/layout/whatsapp-fab";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/seo/json-ld";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Laboratorio de calibración acreditado en Toluca | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "calibración",
    "metrología",
    "ISO 17025",
    "calibración acreditada",
    "calificación de equipos",
    "laboratorio de calibración",
    "Vaisala México",
    "mapeo térmico",
    "Toluca",
    "EMA",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  alternates: { canonical: "/" },
  // Códigos de Search Console y Bing Webmaster Tools. Sin la variable, la
  // etiqueta no se emite (también se puede verificar por DNS).
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Metrología y Calibración Acreditada`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Metrología y Calibración Acreditada`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050d1f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-MX"
      suppressHydrationWarning
      className={`${sans.variable} ${display.variable} ${mono.variable} h-full`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeInitScript + preloaderInitScript }}
        />
      </head>
      {/* suppressHydrationWarning: extensiones del navegador (p. ej. cursores
          personalizados) inyectan atributos en <body> antes de hidratar. */}
      <body className="flex min-h-dvh flex-col antialiased" suppressHydrationWarning>
        {/* Primer elemento enfocable de la pagina: salta los 7 enlaces del
            menu, que se repiten en todas las rutas (WCAG 2.4.1). */}
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        {/* Fondo aura global. Va como primer hijo del <body> y SIN z-index
            para que las capas de blend se compongan contra el color del body;
            el contenido se eleva con `relative z-[1]`. */}
        <AuraBackground />
        <ThemeProvider>
          <SmoothScroll>
            <ScrollReveals />
            <ScrollProgress />
            <Preloader />
            <Navbar />
            {/* tabIndex -1: el enlace de salto necesita poder MOVER el foco
                aqui; sin el, el navegador desplaza pero el foco se queda en el
                menu y el siguiente Tab regresa al principio. */}
            <main id="contenido" tabIndex={-1} className="relative z-[1] flex-1">
              {children}
            </main>
            <Footer />
            <WhatsappFab />
            <DeferredWidgets />
          </SmoothScroll>
        </ThemeProvider>
        <Analytics />
        <OrganizationJsonLd />
        <WebsiteJsonLd />
      </body>
    </html>
  );
}
