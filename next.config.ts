import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // turbopack.root es necesario porque hay múltiples package-lock.json en el equipo.
  // Sin esto Next.js elige el directorio incorrecto como raíz.
  turbopack: {
    root: __dirname,
  },
  images: {
    // Permite quality={100} en el logo SVG del Navbar sin warnings
    qualities: [75, 100],
  },

  // B1 — Security headers HTTP recomendados para producción
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Previene clickjacking (el sitio no puede mostrarse en un iframe externo)
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          // Previene MIME-type sniffing
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          // Controla qué información de referencia se envía
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          // Desactiva funcionalidades del navegador no usadas
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // Fuerza HTTPS en producción (1 año)
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
