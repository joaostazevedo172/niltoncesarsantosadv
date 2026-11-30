import { FaInstagram, FaFacebookF, FaYoutube, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { site, whatsappLink } from "@/lib/siteConfig";

const icones = { instagram: FaInstagram, facebook: FaFacebookF, youtube: FaYoutube, linkedin: FaLinkedinIn } as const;
export const redes = (Object.keys(site.redes) as (keyof typeof site.redes)[]).map((k) => ({ ...site.redes[k], Icon: icones[k] }));

/** Botões em pílula das redes (padrão do rodapé da base). */
export function Socials() {
  return (
    <div className="socials">
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={17} aria-hidden /> WhatsApp</a>
      {redes.map(({ url, rotulo, Icon }) => (
        <a key={rotulo} href={url} target="_blank" rel="noopener noreferrer"><Icon size={16} aria-hidden /> {rotulo}</a>
      ))}
    </div>
  );
}
