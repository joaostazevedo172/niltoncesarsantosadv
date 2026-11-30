import type { NextConfig } from "next";

// URLs do WordPress original → páginas novas (preserva o que o Google já indexou)
const antigos = [
  "civel", "recuperacao-judicial", "propriedade-intelectual", "direito-societario", "contencioso-tributario",
  "direito-administrativo", "direito-ambiental", "direito-eleitoral", "criminal", "direito-desportivo-e-do-entretenimento",
  "direito-do-consumidor", "direito-sucessorio-e-familia", "direito-imobiliario-notarial-e-registral", "direito-de-saude",
  "direito-de-telecomunicacoes", "direito-bancario",
];

const isDev = process.env.NODE_ENV !== "production";

// CSP: o site não carrega nada de terceiros (fontes e imagens são locais).
// 'unsafe-inline' em script é exigido pelos scripts de hidratação do Next sem nonce.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      ...antigos.map((s) => ({ source: `/${s}`, destination: `/areas-de-atuacao/${s}`, permanent: true })),
      { source: "/wp-admin/:path*", destination: "/", permanent: true },
      { source: "/wp-login.php", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
      ],
    }];
  },
};
export default nextConfig;
