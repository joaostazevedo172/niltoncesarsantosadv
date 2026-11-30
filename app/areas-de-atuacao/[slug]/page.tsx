import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import PageHead from "@/components/PageHead";
import Faq from "@/components/Faq";
import { AreaIcon } from "@/components/AreaCards";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import { areas, getArea, grupos, metodologia, site, cta, whatsappLink } from "@/lib/siteConfig";
import { breadcrumb } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return areas.map((a) => ({ slug: a.slug })); }

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = getArea((await params).slug);
  if (!area) return {};
  return {
    title: `${cap(area.termo)} em ${site.localCurto}`,
    description: `${area.resumo} Atendimento em Búzios e Região dos Lagos com o Dr. ${site.advogado}, ${site.oab}.`,
    alternates: { canonical: `/areas-de-atuacao/${area.slug}` },
    openGraph: { title: `${area.titulo} | ${site.marca} Advocacia`, url: `/areas-de-atuacao/${area.slug}` },
  };
}

export default async function AreaPage({ params }: Props) {
  const area = getArea((await params).slug);
  if (!area) notFound();
  const i = areas.findIndex((a) => a.slug === area.slug);
  const relacionadas = [1, 2, 3].map((n) => areas[(i + n) % areas.length]);

  return (
    <>
      <PageHead crumbs={[{ href: "/areas-de-atuacao", label: "Áreas de atuação" }, { href: `/areas-de-atuacao/${area.slug}`, label: area.titulo }]} eyebrow={grupos.find((g) => g.id === area.grupo)?.titulo} titulo={area.titulo} lead={area.resumo} />

      <section className="section">
        <div className="container area-layout">
          <div className="stack">
            <div className="prose" style={{ fontSize: 18 }} data-fade>{area.intro.map((p) => <p key={p}>{p}</p>)}</div>
            <div>
              <h2 className="block-title" data-reveal-words>Como o escritório atua</h2>
              <ul className="checklist">{area.servicos.map((s) => <li key={s}><Check size={16} aria-hidden />{s}</li>)}</ul>
            </div>
            <div>
              <h2 className="block-title" data-reveal-words>Como funciona o atendimento</h2>
              <ol className="steps">{metodologia.etapas.map((e, k) => <li className="step" key={e.t}><span className="num">0{k + 1}</span><h3>{e.t}</h3><p>{e.d}</p></li>)}</ol>
            </div>
            <div>
              <h2 className="block-title" data-reveal-words>Dúvidas frequentes</h2>
              <div style={{ marginInline: 0 }}><Faq items={area.perguntas} /></div>
              <p className="faq-note" style={{ textAlign: "left" }}>Respostas gerais e informativas. Cada caso depende de análise individual.</p>
            </div>
          </div>
          <aside className="aside" aria-label="Atendimento">
            <span className="ico" style={{ width: 46, height: 46, borderRadius: "50%", background: "rgba(210,176,122,.16)", display: "grid", placeItems: "center", color: "var(--gold-hi)" }}><AreaIcon slug={area.slug} /></span>
            <h2>{area.titulo} em Búzios e região</h2>
            <p>Atendimento direto com o Dr. {site.advogado}, <span className="num">{site.oab}</span>.</p>
            <a className="btn gold" href={whatsappLink(`Olá, Dr. Nilton. Gostaria de falar sobre ${area.titulo}.`)} target="_blank" rel="noopener noreferrer" data-magnetic="0.25">
              <FaWhatsapp size={17} aria-hidden /> {cta.principal}
            </a>
            <p className="num">WhatsApp {site.whatsapp.exibicao}</p>
          </aside>
        </div>
      </section>

      <section className="section alt" aria-labelledby="outras">
        <div className="container">
          <div className="sec-head"><span className="eyebrow">Veja também</span><h2 id="outras" data-reveal-words>Outras áreas de atuação.</h2></div>
          <div className="cards">
            {relacionadas.map((a) => (
              <Link key={a.slug} className="card" href={`/areas-de-atuacao/${a.slug}`}>
                <span className="ico"><AreaIcon slug={a.slug} /></span>
                <h3 style={{ fontSize: "1.06rem", fontWeight: 700 }}>{a.titulo}</h3>
                <p>{a.resumo}</p>
                <span className="more">Ver a área <ArrowUpRight size={15} aria-hidden /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA titulo={`Fale sobre ${area.titulo}`} areaInicial={area.titulo} />

      <JsonLd data={breadcrumb([{ name: "Início", path: "/" }, { name: "Áreas de atuação", path: "/areas-de-atuacao" }, { name: area.titulo, path: `/areas-de-atuacao/${area.slug}` }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: area.titulo, serviceType: cap(area.termo), provider: { "@id": `${site.url}/#escritorio` }, areaServed: "Armação dos Búzios e Região dos Lagos, RJ", url: `${site.url}/areas-de-atuacao/${area.slug}`, description: area.resumo }} />
    </>
  );
}
