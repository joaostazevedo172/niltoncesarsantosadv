import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import AreaCards from "@/components/AreaCards";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { home, site } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `Áreas de atuação em ${site.localCurto}`,
  description: "As 16 áreas do Direito atendidas pelo escritório Nilton Cesar dos Santos em Búzios e Região dos Lagos: cível, criminal, família, imobiliário, bancário, tributário e mais.",
  alternates: { canonical: "/areas-de-atuacao" },
};

export default function Areas() {
  return (
    <>
      <PageHead crumbs={[{ href: "/areas-de-atuacao", label: "Áreas de atuação" }]} eyebrow="16 áreas" titulo="Áreas de atuação" lead={home.areas.texto} />
      <section className="section alt"><div className="container"><AreaCards /></div></section>
      <ContactCTA />
      <JsonLd data={breadcrumb([{ name: "Início", path: "/" }, { name: "Áreas de atuação", path: "/areas-de-atuacao" }])} />
    </>
  );
}
