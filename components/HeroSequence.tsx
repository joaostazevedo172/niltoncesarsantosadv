"use client";

import Link from "next/link";
import { useRef } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { gsap, useGSAP } from "@/lib/gsap";
import { home, citacao, cta, whatsappLink, site } from "@/lib/siteConfig";
import Monograma from "./Monograma";
import { splitWords } from "./Motion";

/**
 * Abertura cinematográfica (sequência vetorial controlada pelo scroll, sem vídeo):
 * 1. Ao carregar: o monograma da logo se desenha traço a traço e o dourado preenche;
 *    o título revela palavra a palavra.
 * 2. Ao rolar (desktop, seção fixa): o papel escurece, o texto sai, o monograma cresce
 *    até virar só contorno e a frase de Sobral Pinto acende palavra a palavra.
 * Celular e reduced-motion: sem pin; a frase vem logo abaixo como seção própria.
 */
export default function HeroSequence() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    const q = gsap.utils.selector(root);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const words = splitWords(q("h1")[0] as HTMLElement);
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .set(".hero-mark .stroke", { strokeDasharray: 1, strokeDashoffset: 1 })
        .set(".hero-mark .fill", { opacity: 0 })
        .from(".hero-bg", { opacity: 0, duration: 1.6, ease: "power3.out" }, 0)
        .to(".hero-mark .stroke", { strokeDashoffset: 0, duration: 2.4, ease: "power3.inOut" }, 0.2)
        .to(".hero-mark .fill", { opacity: 1, duration: 1.4, ease: "power3.out" }, 1.9)
        .from(".hero .eyebrow", { opacity: 0, x: -16, duration: 1, ease: "power3.out" }, 0.3)
        .fromTo(words, { yPercent: 120 }, { yPercent: 0, duration: 1.3, stagger: 0.07 }, 0.5)
        .from("[data-hero-item]", { opacity: 0, y: 24, duration: 1, stagger: 0.2, ease: "power3.out" }, 1.1);
    });

    mm.add("(min-width: 1001px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=170%", scrub: 1, pin: ".hero-stage", anticipatePin: 1, invalidateOnRefresh: true },
      })
        .to(".scroll-hint", { opacity: 0, duration: 0.08 }, 0)
        .to(".hero-inner", { opacity: 0, y: -60, duration: 0.28 }, 0)
        .to(".hero-bg .rules", { yPercent: -6, duration: 1 }, 0)
        .to(".hero-dark", { opacity: 1, duration: 0.32 }, 0.08)
        .to(".hero-mark", { xPercent: -70, scale: 2.5, duration: 0.55, ease: "power3.inOut" }, 0.04)
        .to(".hero-mark .fill", { opacity: 0.05, duration: 0.4 }, 0.12)
        .to(".hero-mark .stroke", { opacity: 0.28, duration: 0.4 }, 0.12)
        .to(".hero-quote", { opacity: 1, duration: 0.08 }, 0.42)
        .to(q(".hero-quote .qw"), { opacity: 1, stagger: 0.05, duration: 0.12 }, 0.45)
        .from(".hero-quote footer", { opacity: 0, y: 16, duration: 0.14 }, 0.86);
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="hero" id="inicio" aria-labelledby="hero-titulo">
      <div className="hero-stage">
        <div className="hero-bg" aria-hidden><div className="glow" /><div className="rules" /></div>
        <div className="hero-dark" aria-hidden />
        <div className="hero-mark" aria-hidden><Monograma id="hero" drawable /></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">{site.tipoSociedade}</span>
            <h1 id="hero-titulo">{home.h1.antes} <em>{home.h1.destaque}</em></h1>
            <p data-hero-item>{home.lead}</p>
            <div className="hero-ctas" data-hero-item>
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-magnetic="0.3">
                <FaWhatsapp size={17} aria-hidden /> {cta.principal}
              </a>
              <Link className="btn ghost" href="#areas">Ver áreas de atuação</Link>
            </div>
            <div className="hero-meta" data-hero-item>
              {home.meta.map((m) => <div key={m.k}><strong className="num">{m.k}</strong><span>{m.v}</span></div>)}
            </div>
          </div>
        </div>
        <div className="hero-quote" aria-hidden>
          <div className="container">
            <blockquote>
              <p>{citacao.frase.split(" ").map((w, i) => <span key={i}><span className="qw">{w}</span> </span>)}</p>
              <footer>{citacao.autor}</footer>
            </blockquote>
          </div>
        </div>
        <div className="scroll-hint" aria-hidden>Role<i /></div>
      </div>
    </section>
  );
}
