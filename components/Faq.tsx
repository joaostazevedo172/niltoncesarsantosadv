"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type FaqItem = { p: string; r: string; href?: string; fonte?: string };

/** FAQ no padrão da base: um aberto por vez, abertura suave, botão + região acessíveis. */
export default function Faq({ items }: { items: FaqItem[] }) {
  const base = useId();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq-wrap">
      {items.map((it, i) => {
        const b = `${base}-b${i}`, r = `${base}-r${i}`;
        const isOpen = open === i;
        return (
          <div key={it.p} className={`faq ${isOpen ? "open" : ""}`}>
            <h3>
              <button id={b} aria-expanded={isOpen} aria-controls={r} onClick={() => setOpen(isOpen ? null : i)}>
                {it.p}<span className="pm" aria-hidden><Plus size={16} /></span>
              </button>
            </h3>
            <div id={r} role="region" aria-labelledby={b} className="ans" inert={!isOpen}>
              <div>
                <p>{it.r}</p>
                {it.href && <Link className="link src" href={it.href}>Mais sobre {it.fonte}</Link>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
