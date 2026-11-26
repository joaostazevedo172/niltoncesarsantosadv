import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import AreaIndex from "@/components/AreaList";
import Quote from "@/components/Quote";
import ContactSection from "@/components/ContactSection";
import HeroHome from "@/components/HeroHome";

export default function Home() {
  return (
    <>
      <HeroHome />

      <section className="section" id="areas" aria-labelledby="areas-titulo">
        <div className="container">
          <div className="section-head">
            <h2 id="areas-titulo">Áreas de atuação</h2>
            <p className="lead">Consultoria, negociação e atuação judicial em 16 áreas, organizadas por quem procura o escritório.</p>
          </div>
          <AreaIndex />
        </div>
      </section>

      <Quote />

      <section className="section" aria-labelledby="prof-titulo">
        <div className="container split">
          <div className="frame portrait">
            <Image src="/img/foto-profissional.jpg" alt={`Dr. ${site.advogado}, advogado ${site.oab}`} fill sizes="(max-width: 860px) 100vw, 45vw" />
          </div>
          <div className="stack-lg">
            <div className="stack-sm">
              <h2 id="prof-titulo">Dr. Nilton Cesar dos Santos</h2>
              <p className="muted num" style={{ fontWeight: 600 }}>{site.oab}</p>
            </div>
            <div className="prose muted">
              <p>Natural de Santa Maria Madalena (RJ), formou-se em Direito pela Universidade Federal Fluminense e, no mesmo ano, foi aprovado em concurso para professor substituto da UFF, onde lecionou disciplinas processuais.</p>
              <p>Foi procurador ou assessor jurídico de Trajano de Moraes, São Pedro da Aldeia, Arraial do Cabo e Armação dos Búzios, e presidente do Rotary Club de Búzios.</p>
            </div>
            <div>
              <Link className="btn btn-ghost" href="/profissional">Ler a trajetória completa <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="inst-titulo">
        <div className="container">
          <div className="section-head">
            <h2 id="inst-titulo">Missão, visão e valores</h2>
            <p className="lead">Mais de duas décadas de prática, com atendimento próximo e direto.</p>
          </div>
          <div className="mv">
            <div className="mv-col">
              <h3>Missão</h3>
              <p>Prestar serviços jurídicos com ética, qualidade e empenho, com advogados e colaboradores qualificados e {site.anosDeAtuacao} de atuação.</p>
            </div>
            <div className="mv-col">
              <h3>Visão</h3>
              <p>Ser referência entre os escritórios de advocacia e negócios, reconhecido como moderno, inovador, acolhedor e eficiente.</p>
            </div>
          </div>
          <p style={{ marginTop: 48 }}>
            <Link className="link link-accent" href="/institucional">Conhecer os cinco valores do escritório</Link>
          </p>
        </div>
      </section>

      <ContactSection titulo="Fale com o Dr. Nilton" />
    </>
  );
}
