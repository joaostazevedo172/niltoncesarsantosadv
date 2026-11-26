import Link from "next/link";
import Image from "next/image";
import { site, whatsappLink, ctaPrincipal } from "@/lib/site";
import { FaWhatsapp } from "./Social";

/**
 * Hero editorial: o título corre por cima do retrato, como capa de revista.
 * Momento autoral do site: o arco dourado se desenha enquanto o retrato sobe.
 */
export default function HeroHome() {
  return (
    <section className="hero2" aria-labelledby="hero-titulo">
      <div className="hero2-bg" data-hero-glow />

      <div className="hero2-figure" aria-hidden={false}>
        <svg className="hero2-arc" viewBox="0 0 100 100" aria-hidden data-hero-arc>
          <circle cx="50" cy="50" r="49.5" pathLength={1} />
        </svg>
        <Image
          className="hero2-photo"
          src="/img/nilton-recorte.webp"
          alt={`Dr. ${site.advogado}, advogado ${site.oab}`}
          width={1192}
          height={1238}
          priority
          sizes="(max-width: 900px) 120vw, 55vw"
          data-hero-photo
        />
      </div>

      <div className="container hero2-text">
        <h1 id="hero-titulo" data-split>
          Advogado em Búzios e na <em>Região dos Lagos</em>
        </h1>
        <p className="hero2-lead" data-hero-item>
          Dr. {site.advogado}, <span className="num">{site.oab}</span>. Há {site.anosDeAtuacao} atende pessoas,
          empresas e municípios em 16 áreas do Direito, do cível ao criminal.
        </p>
        <div className="hero-actions" data-hero-item>
          <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noopener" data-magnetic>
            <FaWhatsapp size={18} aria-hidden /> {ctaPrincipal}
          </a>
          <Link className="btn btn-ghost btn-on-dark" href="/areas-de-atuacao">Ver áreas de atuação</Link>
        </div>
      </div>
    </section>
  );
}
