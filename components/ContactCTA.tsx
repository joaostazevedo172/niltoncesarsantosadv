import { FaWhatsapp } from "react-icons/fa6";
import { Phone } from "lucide-react";
import { home, site, whatsappLink } from "@/lib/siteConfig";
import Monograma from "./Monograma";
import Briefing from "./Briefing";
import { redes } from "./Social";

export default function ContactCTA({ titulo = home.contato.titulo, areaInicial = "", h1 = false }: { titulo?: string; areaInicial?: string; h1?: boolean }) {
  const H = h1 ? "h1" : "h2";
  return (
    <section className="section cta on-dark" id="contato" aria-labelledby="contato-titulo" style={h1 ? { paddingTop: "calc(var(--header-h) + 72px)" } : undefined}>
      <div className="container">
        <div className="head">
          <Monograma id="cta" className="mark" />
          <H id="contato-titulo" data-reveal-words>{titulo}</H>
          <p data-fade>{home.contato.texto}</p>
          <div className="quick" data-fade>
            <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={17} aria-hidden /> Prefiro chamar direto no WhatsApp</a>
            <a className="btn" href={`tel:${site.whatsapp.tel}`}><Phone size={16} aria-hidden /> Ligar <span className="num">{site.whatsapp.exibicao}</span></a>
          </div>
        </div>
        <Briefing areaInicial={areaInicial} />
        <div className="contact-lines">
          <span>Atendimento em {site.cidade} e na {site.regiao}, {site.uf}{site.endereco ? ` · ${site.endereco.rua}, ${site.endereco.bairro}` : ""}{site.horario ? ` · ${site.horario}` : ""}</span>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {redes.map((r) => <a key={r.rotulo} href={r.url} target="_blank" rel="noopener noreferrer">{r.rotulo}</a>)}
        </div>
      </div>
    </section>
  );
}
