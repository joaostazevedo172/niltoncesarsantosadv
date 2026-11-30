"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, X, Scale, TrendingUp, Lightbulb, Handshake, Receipt, Landmark, Leaf, Vote, Gavel, Trophy, ShoppingBag, Users, House, HeartPulse, RadioTower, Banknote, type LucideIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { areas, grupos, cta, whatsappLink, type Area } from "@/lib/siteConfig";

const icones: Record<string, LucideIcon> = {
  civel: Scale, "recuperacao-judicial": TrendingUp, "propriedade-intelectual": Lightbulb, "direito-societario": Handshake,
  "contencioso-tributario": Receipt, "direito-administrativo": Landmark, "direito-ambiental": Leaf, "direito-eleitoral": Vote,
  criminal: Gavel, "direito-desportivo-e-do-entretenimento": Trophy, "direito-do-consumidor": ShoppingBag,
  "direito-sucessorio-e-familia": Users, "direito-imobiliario-notarial-e-registral": House, "direito-de-saude": HeartPulse,
  "direito-de-telecomunicacoes": RadioTower, "direito-bancario": Banknote,
};
export const AreaIcon = ({ slug, size = 20 }: { slug: string; size?: number }) => { const I = icones[slug] ?? Scale; return <I size={size} strokeWidth={1.6} aria-hidden />; };

/** As 16 áreas em cards (base Seu Logotipo), agrupadas por quem procura; cada card abre um modal com o resumo. */
export default function AreaCards() {
  const [aberta, setAberta] = useState<Area | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aberta) return;
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberta(null);
      if (e.key === "Tab" && boxRef.current) {
        const f = boxRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(t); document.documentElement.style.overflow = ""; window.removeEventListener("keydown", onKey); opener.current?.focus({ preventScroll: true }); };
  }, [aberta]);

  const grupo = aberta ? grupos.find((g) => g.id === aberta.grupo)! : null;

  return (
    <>
      {grupos.map((g) => {
        const itens = areas.filter((a) => a.grupo === g.id);
        return (
          <div className="group" key={g.id}>
            <div className="group-head"><h3>{g.titulo}</h3><p>{g.texto} · {itens.length} áreas</p></div>
            <div className="cards">
              {itens.map((a) => (
                <button key={a.slug} className="card" data-fade onClick={(e) => { opener.current = e.currentTarget; setAberta(a); }} aria-haspopup="dialog">
                  <span className="ico"><AreaIcon slug={a.slug} /></span>
                  <h4>{a.titulo}</h4>
                  <p>{a.resumo}</p>
                  <span className="more">Ver detalhes <ArrowRight size={15} aria-hidden /></span>
                </button>
              ))}
            </div>
          </div>
        );
      })}

      <div className={`modal ${aberta ? "open" : ""}`} role="dialog" aria-modal="true" aria-labelledby="modal-titulo" inert={!aberta}>
        <div className="backdrop" onClick={() => setAberta(null)} />
        <div className="box" ref={boxRef}>
          <button ref={closeRef} className="close" aria-label="Fechar" onClick={() => setAberta(null)}><X size={18} aria-hidden /></button>
          {aberta && grupo && (
            <>
              <span className="cat">{grupo.titulo}</span>
              <h3 id="modal-titulo">{aberta.titulo}</h3>
              {aberta.intro.map((p) => <p key={p}>{p}</p>)}
              <ul className="svc">{aberta.servicos.map((s) => <li key={s}><Check size={15} aria-hidden />{s}</li>)}</ul>
              <div className="actions">
                <a className="btn" href={whatsappLink(`Olá, Dr. Nilton. Gostaria de falar sobre ${aberta.titulo}.`)} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={17} aria-hidden /> {cta.principal}</a>
                <Link className="btn ghost" href={`/areas-de-atuacao/${aberta.slug}`} onClick={() => setAberta(null)}>Página completa da área</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
