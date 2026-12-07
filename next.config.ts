import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90, 100],
  },
  experimental: {
    globalNotFound: true,
  },
  // Fichiers du calendrier de l'Avent : lus à la demande par leur route, ils doivent partir avec le déploiement.
  outputFileTracingIncludes: {
    "/calendrier-de-l-avent/fichiers/*": ["./content/avent/**/*"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Logos and blog images: names can be reused when an image is replaced, so keep a short cache.
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      // Fiches mémo PDF (liens des articles) : le navigateur les télécharge au clic au lieu de les ouvrir.
      // Cache court : le nom d'un fichier peut être réutilisé quand une fiche est mise à jour.
      {
        source: "/fiches/:path*",
        headers: [
          { key: "Content-Disposition", value: "attachment" },
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
      // Photos are versioned by file name (a new photo gets a new name), so they can be cached for a year.
      {
        source: "/images/photos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
