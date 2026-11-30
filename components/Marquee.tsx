import { areas } from "@/lib/siteConfig";

export default function Marquee() {
  const nomes = areas.map((a) => a.titulo.replace(/^Direito (de |do |da )?/, ""));
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {[...nomes, ...nomes].map((n, i) => <span key={i}>{n}</span>)}
      </div>
    </div>
  );
}
