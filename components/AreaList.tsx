import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { areas, grupos, type Area } from "@/lib/areas";

export function AreaRows({ items }: { items: Area[] }) {
  return (
    <ul className="area-rows">
      {items.map((a) => (
        <li key={a.slug}>
          <Link href={`/areas-de-atuacao/${a.slug}`} className="area-row">
            <span className="area-row-title">{a.titulo}</span>
            <span className="area-row-text">{a.resumo}</span>
            <ArrowUpRight className="area-row-arrow" size={20} strokeWidth={1.5} aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Índice das 16 áreas agrupado por quem procura o escritório. */
export default function AreaIndex() {
  return (
    <div className="area-index">
      {grupos.map((g) => (
        <section key={g.id} className="area-group" aria-labelledby={`grupo-${g.id}`}>
          <div className="area-group-head">
            <h3 id={`grupo-${g.id}`}>{g.titulo}</h3>
            <p>{g.texto}</p>
          </div>
          <AreaRows items={areas.filter((a) => a.grupo === g.id)} />
        </section>
      ))}
    </div>
  );
}
