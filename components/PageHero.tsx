import Link from "next/link";

export default function PageHero({ crumbs, titulo, lead }: { crumbs: { href: string; label: string }[]; label?: string; titulo: string; lead?: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav aria-label="Você está em" className="crumbs">
          <Link href="/">Início</Link>
          {crumbs.map((c) => (
            <span key={c.href} style={{ display: "contents" }}>
              <span aria-hidden>/</span>
              <Link href={c.href}>{c.label}</Link>
            </span>
          ))}
        </nav>
        <h1>{titulo}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
