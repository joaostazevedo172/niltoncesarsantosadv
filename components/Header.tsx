"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { nav, site, cta, whatsappLink } from "@/lib/siteConfig";
import Monograma from "./Monograma";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 500 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 500) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) setTimeout(() => closeBtn.current?.focus(), 40);
    else if (wasOpen.current) menuBtn.current?.focus();
    wasOpen.current = open;
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && drawer.current) {
        const f = drawer.current.querySelectorAll<HTMLElement>("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""} ${hidden && !open ? "hide" : ""}`}>
        <div className="container nav">
          <Link href="/" className="brand" aria-label={`${site.razaoSocial}, página inicial`}>
            <Monograma id="hdr" className="mark" />
            <span className="brand-txt"><b>{site.marca}</b><small>{site.tipoSociedade}</small></span>
          </Link>
          <ul className="nav-links">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} aria-current={active(n.href) ? "page" : undefined} data-magnetic="0.2">{n.label}</Link></li>
            ))}
          </ul>
          <a className="btn sm" href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-magnetic="0.25">{cta.principal}</a>
          <button ref={menuBtn} className="burger" aria-label="Abrir menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
            <i /><i /><i />
          </button>
        </div>
      </header>

      <div ref={drawer} id="menu" className={`drawer ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
        <button ref={closeBtn} className="close" aria-label="Fechar menu" onClick={() => setOpen(false)}><X size={20} aria-hidden /></button>
        <nav aria-label="Menu">
          <Link href="/">Início</Link>
          {nav.map((n) => <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined}>{n.label}</Link>)}
        </nav>
        <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={18} aria-hidden /> {cta.principal}</a>
        <p className="note num">WhatsApp {site.whatsapp.exibicao} · {site.oab}</p>
      </div>
    </>
  );
}
