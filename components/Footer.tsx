import Link from "next/link";
import { areas, nav, site, legal } from "@/lib/siteConfig";
import Monograma from "./Monograma";
import { Socials } from "./Social";

export default function Footer() {
  const meio = Math.ceil(areas.length / 2);
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot">
          <div className="foot-brand">
            <Link href="/" className="brand" aria-label="Página inicial">
              <Monograma id="ftr" className="mark" />
              <span className="brand-txt"><b>{site.marca}</b><small>{site.tipoSociedade}</small></span>
            </Link>
            <p>Advogado responsável: {site.nomeCompleto}, <span className="num">{site.oab}</span>. Atendimento em {site.cidade} e na {site.regiao}, {site.uf}.</p>
          </div>
          <nav className="foot-cols" aria-label="Rodapé">
            <div><h2>Escritório</h2><ul><li><Link href="/">Início</Link></li>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul></div>
            <div><h2>Áreas</h2><ul>{areas.slice(0, meio).map((a) => <li key={a.slug}><Link href={`/areas-de-atuacao/${a.slug}`}>{a.titulo}</Link></li>)}</ul></div>
            <div><h2 aria-hidden style={{ visibility: "hidden" }}>Mais áreas</h2><ul>{areas.slice(meio).map((a) => <li key={a.slug}><Link href={`/areas-de-atuacao/${a.slug}`}>{a.titulo}</Link></li>)}</ul></div>
          </nav>
        </div>
        <Socials />
        <div className="copy">
          <span>© {new Date().getFullYear()} {site.razaoSocial} · <span className="num">{site.oab}</span></span>
          <span><Link href="/politica-de-privacidade">Política de Privacidade</Link> · <Link href="/termos-de-uso">Termos de Uso</Link></span>
        </div>
        <div className="credit">
          <span>{legal.aviso}</span>
          <span>Desenvolvido por <a href={site.creditos.url} target="_blank" rel="noopener noreferrer"><b>{site.creditos.nome}</b></a></span>
        </div>
      </div>
    </footer>
  );
}
