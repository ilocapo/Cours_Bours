/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  // En-têtes de sécurité : pas d'affichage du site dans un cadre étranger (clic piégé), pas de devinette du type de fichier,
  // pas de caméra ni de micro, et les formulaires n'envoient qu'à ce site.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
        ],
      },
      { source: "/admin/:path*", headers: [{ key: "Cache-Control", value: "no-store" }, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/admin/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
  // Liens courts pour la bio Instagram, les affiches et les QR codes.
  async redirects() {
    return [
      { source: "/instagram", destination: "https://ig.me/m/zst_beauty_center", permanent: false },
      { source: "/whatsapp", destination: "https://wa.me/2290167703535?text=Bonjour%2C%20je%20souhaite%20r%C3%A9server%20un%20rituel%20chez%20ZST%20Beauty%20Center.", permanent: false },
    ];
  },
  // La réservation interne s'active seule dès que la base est branchée (SUPABASE_URL),
  // ou explicitement avec NEXT_PUBLIC_BOOKING_INTERNAL=1. Valeur figée à la construction du site.
  env: {
    NEXT_PUBLIC_BOOKING_INTERNAL: process.env.NEXT_PUBLIC_BOOKING_INTERNAL || (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? "1" : ""),
  },
};
export default nextConfig;
