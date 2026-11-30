import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Manifesto from "@/components/Manifesto";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/schema";
import { institucional, metodologia, site } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "O escritório: missão, visão e valores",
  description: `Conheça a ${site.razaoSocial}: ${site.anosDeAtuacao} de atuação, missão, visão, valores e como cada caso é conduzido.`,
  alternates: { canonical: "/institucional" },
};

export default function Institucional() {
  return (
    <>
      <PageHead crumbs={[{ href: "/institucional", label: "O escritório" }]} eyebrow={site.tipoSociedade} titulo={institucional.titulo} lead={institucional.lead} />
      <section className="section">
        <div className="container">
          <div className="mv">
            <div className="mv-card" data-fade><h2 className="eyebrow">Missão</h2><p>{institucional.missao}</p></div>
            <div className="mv-card" data-fade><h2 className="eyebrow">Visão</h2><p>{institucional.visao}</p></div>
          </div>
          <h2 className="sr-only">Valores</h2>
          <ul className="values" data-fade>{institucional.valores.map((v) => <li key={v.t}><h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 6 }}>{v.t}</h3><p>{v.d}</p></li>)}</ul>
        </div>
      </section>
      <Manifesto solo={false} />
      <section className="section alt" aria-labelledby="metodo">
        <div className="container">
          <div className="sec-head"><span className="eyebrow">Diferenciais</span><h2 id="metodo" data-reveal-words>{`${metodologia.titulo}.`}</h2><p data-fade>{metodologia.texto}</p></div>
          <div className="difs">{metodologia.pilares.map((p, i) => <div className="dif" key={p.t} data-fade><span className="n">0{i + 1}</span><h3>{p.t}</h3><p>{p.d}</p></div>)}</div>
          <ol className="steps" style={{ marginTop: 20 }} aria-label="Etapas do atendimento">{metodologia.etapas.map((e, i) => <li className="step" key={e.t} data-fade><span className="num">0{i + 1}</span><h3>{e.t}</h3><p>{e.d}</p></li>)}</ol>
        </div>
      </section>
      <ContactCTA />
      <JsonLd data={breadcrumb([{ name: "Início", path: "/" }, { name: "O escritório", path: "/institucional" }])} />
    </>
  );
}
