import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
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
