import type { Metadata } from "next";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import PageHead from "@/components/PageHead";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { profissional, site, cta, whatsappLink } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `Dr. ${site.advogado}, ${site.oab}`,
  description: `Trajetória do advogado ${site.advogado} (${site.oab}): formado pela UFF, ex-professor substituto da UFF e procurador ou assessor jurídico de quatro municípios fluminenses.`,
  alternates: { canonical: "/profissional" },
};

export default function Profissional() {
  return (
    <>
      <PageHead crumbs={[{ href: "/profissional", label: "Dr. Nilton" }]} eyebrow="Sobre o advogado" titulo={profissional.titulo} lead={profissional.lead} />
      <section className="section">
        <div className="container about" style={{ alignItems: "start" }}>
          <div style={{ position: "sticky", top: "calc(var(--header-h) + 24px)" }}>
            <div className="about-visual">
              <div className="plx" data-parallax="6"><Image src="/img/dr-nilton-escritorio.jpg" alt={`Dr. ${site.advogado} em seu escritório`} fill priority sizes="(max-width: 900px) 100vw, 45vw" /></div>
              <div className="tag"><b>●</b>&nbsp; Dr. Nilton · <span className="num">{site.oab}</span></div>
            </div>
          </div>
          <div className="about-text">
            <span className="eyebrow">Trajetória</span>
            <h2 data-reveal-words>Da sala de aula à advocacia.</h2>
            <p data-fade>{profissional.resumo}</p>
            <ol className="timeline" style={{ margin: "28px 0 34px" }}>{profissional.trajetoria.map((t) => <li key={t.yr} data-fade><span className="yr">{t.yr}</span><p>{t.d}</p></li>)}</ol>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 14 }}>Municípios assessorados</h3>
            <div className="pills" style={{ marginBottom: 34 }}>{profissional.municipios.map((m) => <span className="pill" key={m}>{m}</span>)}</div>
            <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-magnetic="0.3"><FaWhatsapp size={17} aria-hidden /> {cta.principal}</a>
          </div>
        </div>
      </section>
      <ContactCTA />
      <JsonLd data={breadcrumb([{ name: "Início", path: "/" }, { name: "Dr. Nilton", path: "/profissional" }])} />
    </>
  );
}
