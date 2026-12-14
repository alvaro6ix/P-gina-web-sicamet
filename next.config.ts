import type { NextConfig } from "next";
import createMDX from "@next/mdx";

/**
 * Direcciones del sitio anterior (WordPress) que Google ya tiene indexadas.
 * Sin esto, al apuntar el dominio aquí darían 404 y se perdería su posición.
 * Se tomaron del sitemap de www.sicamet.mx el 2026-12-14. `permanent` envía un
 * 308, que los buscadores tratan igual que un 301.
 */
const OLD_PAGES: Record<string, string> = {
  calibracion: "/servicios/calibracion",
  calificacion: "/servicios/calificacion",
  capacitacion: "/servicios/consultoria",
  vaisala: "/servicios/vaisala",
  contacto: "/contacto",
  nosotros: "/nosotros",
  servicios: "/servicios",
  acreditaciones: "/acreditaciones",
  "centro-de-quejas": "/centro-de-quejas",
  "aviso-de-privacidad": "/aviso-de-privacidad",
};

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // /calibracion → /servicios/calibracion (solo las que cambiaron de ruta)
      ...Object.entries(OLD_PAGES)
        .filter(([slug, to]) => to !== `/${slug}`)
        .map(([slug, destination]) => ({
          source: `/${slug}`,
          destination,
          permanent: true,
        })),
      // Copia vieja del sitio que sigue enlazada: /2024/contacto, etc.
      ...Object.entries(OLD_PAGES).map(([slug, destination]) => ({
        source: `/2024/${slug}`,
        destination,
        permanent: true,
      })),
      { source: "/2024", destination: "/", permanent: true },
      // Certificados de acreditación: conservan su nombre de archivo.
      {
        source:
          "/wp-content/uploads/:year/:month/:file(AE18|D145|E111|F44|FL20|H11|M77|ME01|OP21|P51|T56|V40).pdf",
        destination: "/acreditaciones/:file.pdf",
        permanent: true,
      },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
    ];
  },
  // Permite usar .md / .mdx como páginas y componentes de contenido
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  /**
   * Ver el sitio desde OTRA PC de la red (`npm run dev:lan`).
   * El servidor de desarrollo bloquea por defecto las peticiones que no vienen
   * de localhost; aquí se autorizan las IP privadas de la red local.
   */
  allowedDevOrigins: [
    "192.168.0.*",
    "192.168.1.*",
    "10.0.0.*",
    "172.18.0.*",
    // Túneles de VS Code (Ports -> Forward a Port), para ver el sitio
    // desde el teléfono u otra red sin estar en la LAN.
    "*.devtunnels.ms",
    "*.usw3.devtunnels.ms",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 100],
  },
};

const withMDX = createMDX({
  // Se pueden agregar plugins remark/rehype aquí si se necesitan
});

export default withMDX(nextConfig);
