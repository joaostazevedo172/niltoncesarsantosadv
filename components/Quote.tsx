export default function Quote() {
  const frase = "A advocacia não é profissão de covardes.";
  return (
    <section className="on-night section" aria-labelledby="citacao">
      <div className="container">
        <h2 className="sr-only" id="citacao">Citação que orienta o escritório</h2>
        <blockquote style={{ margin: 0 }}>
          <p className="quote" data-scrub-words aria-label={frase}>
            {frase.split(" ").map((w, i) => (
              <span key={i} aria-hidden>
                <span className="w">{w}</span>{" "}
              </span>
            ))}
          </p>
          <footer className="quote-by">Heráclito Fontoura Sobral Pinto, advogado e jurista</footer>
        </blockquote>
      </div>
    </section>
  );
}
