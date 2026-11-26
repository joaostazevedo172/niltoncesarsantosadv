"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { nav, whatsappLink, ctaPrincipal, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/";
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    // foco entra no menu ao abrir e volta ao botão ao fechar
    // espera o menu ficar visível (transição de visibility) antes de focar
    if (open) setTimeout(() => closeBtn.current?.focus(), 40);
    else if (wasOpen.current) menuBtn.current?.focus();
    wasOpen.current = open;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && open && drawerRef.current) {
        const f = drawerRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className={`header ${solid || !overHero ? "is-solid" : ""} ${overHero ? "is-dark" : ""}`}>
        <div className="container header-inner">
          {/* Logo oficial: troque este bloco por <Image src="/img/logo.png" .../> quando o arquivo chegar */}
          <Link href="/" className="brand" aria-label={`${site.nome} — página inicial`}>
            <span className="brand-name">Nilton Cesar dos Santos</span>
            <span className="brand-sub">Advocacia · {site.oab}</span>
          </Link>
          <nav className="nav" aria-label="Principal">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
            <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noopener">
              {ctaPrincipal}
            </a>
          </nav>
          <button ref={menuBtn} className="menu-btn" aria-label="Abrir menu" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)}>
            <Menu size={20} aria-hidden />
          </button>
        </div>
      </header>

      <div ref={drawerRef} id="drawer" className={`drawer ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
        <button ref={closeBtn} className="menu-btn drawer-close" style={{ display: "inline-flex" }} aria-label="Fechar menu" onClick={() => setOpen(false)}>
          <X size={20} aria-hidden />
        </button>
        <Link href="/" className="big">Início</Link>
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="big" aria-current={isActive(n.href) ? "page" : undefined}>
            {n.label}
          </Link>
        ))}
        <a className="btn btn-primary" style={{ marginTop: 24 }} href={whatsappLink()} target="_blank" rel="noopener">
          {ctaPrincipal} <ArrowRight size={16} aria-hidden />
        </a>
        <p style={{ marginTop: 16, color: "var(--night-gray)", fontSize: 16 }}>WhatsApp {site.whatsapp.exibicao}</p>
      </div>
    </>
  );
}
