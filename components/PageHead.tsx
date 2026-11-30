import Link from "next/link";

export default function PageHead({ crumbs, eyebrow, titulo, lead }: { crumbs: { href: string; label: string }[]; eyebrow?: string; titulo: string; lead?: string }) {
  return (
    <section className="page-head">
      <div className="glow" aria-hidden />
      <div className="container">
        <nav aria-label="Você está em" className="crumbs">
          <Link href="/">Início</Link>
          {crumbs.map((c, i) => (
            <span key={c.href} style={{ display: "contents" }}>
              <span aria-hidden>/</span>
              <Link href={c.href} aria-current={i === crumbs.length - 1 ? "page" : undefined}>{c.label}</Link>
            </span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 data-reveal-words>{titulo}</h1>
        {lead && <p className="lead" data-fade>{lead}</p>}
      </div>
    </section>
  );
}
