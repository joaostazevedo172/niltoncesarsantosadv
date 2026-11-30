import type { Metadata } from "next";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { site } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contato e agendamento",
  description: `Agende um atendimento com o advogado ${site.advogado} em Búzios e Região dos Lagos. WhatsApp ${site.whatsapp.exibicao}, Instagram, Facebook, YouTube e LinkedIn.`,
  alternates: { canonical: "/contato" },
};

export default function Contato() {
  return (
    <>
      <ContactCTA h1 titulo="Contato e agendamento" />
      <JsonLd data={breadcrumb([{ name: "Início", path: "/" }, { name: "Contato", path: "/contato" }])} />
    </>
  );
}
