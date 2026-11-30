import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SmoothScroll from "@/components/SmoothScroll";
import Motion from "@/components/Motion";
import JsonLd from "@/components/JsonLd";
import { orgSchema } from "@/lib/schema";
import { site } from "@/lib/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Advogado em ${site.localCurto} | ${site.advogado}`, template: `%s | ${site.marca} Advocacia` },
  description: `${site.razaoSocial}. Dr. ${site.advogado}, ${site.oab}, há ${site.anosDeAtuacao} em 16 áreas do Direito em Armação dos Búzios e na Região dos Lagos (RJ).`,
  applicationName: site.razaoSocial,
  authors: [{ name: site.advogado }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: site.razaoSocial, url: site.url },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  // PENDENTE: código de verificação do Google Search Console
  // verification: { google: "XXXX" },
};

export const viewport: Viewport = { themeColor: "#111113", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#conteudo">Pular para o conteúdo</a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <SmoothScroll />
        <Motion />
        <JsonLd data={orgSchema} />
      </body>
    </html>
  );
}
