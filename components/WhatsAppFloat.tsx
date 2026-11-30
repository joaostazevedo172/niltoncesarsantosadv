"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { cta, whatsappLink } from "@/lib/siteConfig";

/** Aparece depois da primeira tela e some quando o bloco de contato está visível (sem CTA duplicado). */
export default function WhatsAppFloat() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const c = document.getElementById("contato")?.getBoundingClientRect();
      const inContact = c ? c.top < window.innerHeight * 0.85 && c.bottom > 0 : false;
      setOn(window.scrollY > window.innerHeight * 0.7 && !inContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <a className={`wa-float ${on ? "" : "off"}`} href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label={`${cta.principal} pelo WhatsApp`} tabIndex={on ? 0 : -1}>
        <FaWhatsapp size={26} aria-hidden />
      </a>
      <div className={`mobile-bar ${on ? "" : "off"}`}>
        <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer" tabIndex={on ? 0 : -1}><FaWhatsapp size={18} aria-hidden /> {cta.principal}</a>
      </div>
    </>
  );
}
