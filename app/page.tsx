import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import HeroSequence from "@/components/HeroSequence";
import Manifesto from "@/components/Manifesto";
import Marquee from "@/components/Marquee";
import AreaCards from "@/components/AreaCards";
import Faq from "@/components/Faq";
import ContactCTA from "@/components/ContactCTA";
import { home, site, metodologia, institucional, faqHome, areas } from "@/lib/siteConfig";

export default function Home() {
  const faq = faqHome.map((f) => {
    const a = areas.find((x) => x.slug === f.slug)!;
    return { ...a.perguntas[f.pergunta], href: `/areas-de-atuacao/${f.slug}`, fonte: f.area };
  });

  return (
    <>
      <HeroSequence />
      <Manifesto />
      <Marquee />

      {/* Sobre */}
      <section className="section" id="sobre" aria-labelledby="sobre-titulo">
        <div className="container about">
          <div className="about-visual" data-fade>
            <div className="plx" data-parallax="6"><Image src="/img/dr-nilton-escritorio.jpg" alt={`Dr. ${site.advogado} em seu escritório`} fill sizes="(max-width: 900px) 100vw, 45vw" /></div>
            <div className="tag"><b>●</b>&nbsp; Dr. Nilton · <span className="num">{site.oab}</span></div>
          </div>
          <div className="about-text">
            <span className="eyebrow">Sobre</span>
            <h2 id="sobre-titulo" data-reveal-words>{home.sobre.titulo}</h2>
            {home.sobre.paragrafos.map((p) => <p key={p} data-fade>{p}</p>)}
            <ul className="valores" data-fade>
              {home.sobre.destaques.map((d) => (
                <li key={d.b}><Check aria-hidden /><span><b style={{ color: "var(--ink)" }}>{d.b}</b> {d.d}</span></li>
              ))}
            </ul>
            <Link className="btn ghost" href="/profissional">Conhecer a trajetória <ArrowRight className="arrow" size={16} aria-hidden /></Link>
          </div>
        </div>
      </section>

      {/* Áreas */}
      <section className="section alt" id="areas" aria-labelledby="areas-titulo">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Áreas de atuação</span>
            <h2 id="areas-titulo" data-reveal-words>16 áreas, organizadas por quem procura.</h2>
            <p data-fade>{home.areas.texto} Clique em uma área para ver os detalhes.</p>
          </div>
          <AreaCards />
        </div>
      </section>

      {/* Diferenciais */}
      <section className="section" id="diferenciais" aria-labelledby="dif-titulo">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Diferenciais</span>
            <h2 id="dif-titulo" data-reveal-words>{`${metodologia.titulo}.`}</h2>
            <p data-fade>{metodologia.texto}</p>
          </div>
          <div className="difs">
            {metodologia.pilares.map((p, i) => (
              <div className="dif" key={p.t} data-fade><span className="n">0{i + 1}</span><h3>{p.t}</h3><p>{p.d}</p></div>
            ))}
          </div>
          <div className="passo-cta" data-fade>
            <div>
              <h3>Como funciona o atendimento</h3>
              <p>Do primeiro contato ao acompanhamento do caso, em três etapas.</p>
            </div>
            <a className="btn gold" href="#contato">Começar pelo primeiro contato <ArrowRight className="arrow" size={16} aria-hidden /></a>
          </div>
          <ol className="steps" style={{ marginTop: 20 }} aria-label="Etapas do atendimento">
            {metodologia.etapas.map((e, i) => <li className="step" key={e.t} data-fade><span className="num">0{i + 1}</span><h4>{e.t}</h4><p>{e.d}</p></li>)}
          </ol>
        </div>
      </section>

      {/* Escritório */}
      <section className="section alt" id="escritorio" aria-labelledby="esc-titulo">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">O escritório</span>
            <h2 id="esc-titulo" data-reveal-words>{`${institucional.titulo}.`}</h2>
            <p data-fade>{institucional.lead}</p>
          </div>
          <div className="mv">
            <div className="mv-card" data-fade><span className="eyebrow">Missão</span><p>{institucional.missao}</p></div>
            <div className="mv-card" data-fade><span className="eyebrow">Visão</span><p>{institucional.visao}</p></div>
          </div>
          <ul className="values" aria-label="Valores" data-fade>
            {institucional.valores.map((v) => <li key={v.t}><h4>{v.t}</h4><p>{v.d}</p></li>)}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq" aria-labelledby="faq-titulo">
        <div className="container">
          <div className="sec-head center">
            <span className="eyebrow">Dúvidas</span>
            <h2 id="faq-titulo" data-reveal-words>{`${home.faq.titulo}.`}</h2>
            <p data-fade>Reunimos perguntas comuns sobre as áreas de atuação do escritório.</p>
          </div>
          <Faq items={faq} />
          <p className="faq-note">{home.faq.texto}</p>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
