import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head" style={{ minHeight: "80svh" }}>
      <div className="container" style={{ display: "grid", gap: 24 }}>
        <h1>Esta página mudou de endereço</h1>
        <p className="lead" style={{ color: "var(--muted)" }}>O site foi reconstruído. Todo o conteúdo continua disponível pelas páginas abaixo.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Link className="btn" href="/">Ir para o início</Link>
          <Link className="btn ghost" href="/areas-de-atuacao">Ver áreas de atuação</Link>
        </div>
      </div>
    </section>
  );
}
