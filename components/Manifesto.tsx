"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { citacao } from "@/lib/siteConfig";

/** A frase de Sobral Pinto como seção própria no celular e com reduced-motion (no desktop ela vive na sequência do hero). */
export default function Manifesto({ solo = true }: { solo?: boolean }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(gsap.utils.selector(root)(".qw"), { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 55%", scrub: true } });
    });
    return () => mm.revert();
  }, { scope: root });
  return (
    <section ref={root} className={`section manifesto on-dark ${solo ? "solo" : ""}`} aria-label="Citação que orienta o escritório">
      <div className="container">
        <span className="eyebrow">O que orienta o escritório</span>
        <blockquote style={{ margin: 0 }}>
          <p className="q">{citacao.frase.split(" ").map((w, i) => <span key={i}><span className="qw">{w}</span> </span>)}</p>
          <footer>{citacao.autor}</footer>
        </blockquote>
      </div>
    </section>
  );
}
