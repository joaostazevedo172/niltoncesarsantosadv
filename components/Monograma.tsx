import { MONOGRAMA_PATH, MONOGRAMA_VIEWBOX } from "@/lib/monograma";

/** Monograma da logo. `drawable` adiciona o traço usado na animação de desenho. */
export default function Monograma({ id = "m", drawable = false, className, title }: { id?: string; drawable?: boolean; className?: string; title?: string }) {
  const gid = `bronze-${id}`;
  return (
    <svg viewBox={MONOGRAMA_VIEWBOX} className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dcc18b" />
          <stop offset="0.5" stopColor="#b8935a" />
          <stop offset="1" stopColor="#8a6833" />
        </linearGradient>
      </defs>
      <path className="fill" d={MONOGRAMA_PATH} fill={`url(#${gid})`} fillRule="evenodd" />
      {drawable && <path className="stroke" d={MONOGRAMA_PATH} pathLength={1} fill="none" />}
    </svg>
  );
}
