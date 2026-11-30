"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Camada de movimento das páginas (o hero tem a sua própria sequência):
 *  data-reveal-words → título revelado palavra a palavra ao entrar na tela (expo.out)
 *  data-fade         → bloco sobe 24px e aparece (power3.out), uma vez
 *  data-parallax="N" → imagem desloca N% enquanto a moldura cruza a tela
 *  data-magnetic     → CTA e links de navegação atraídos pelo cursor (só mouse)
 * Com prefers-reduced-motion nada se desloca e tudo já aparece no estado final.
 */
export function splitWords(el: HTMLElement) {
  if (el.dataset.split) return el.querySelectorAll<HTMLElement>(".rw > span");
  el.setAttribute("aria-label", (el.textContent || "").replace(/\s+/g, " ").trim());
  const parts: string[] = [];
  el.childNodes.forEach((n) => {
    const tag = n.nodeType === 1 ? (n as Element).tagName.toLowerCase() : null;
    (n.textContent || "").split(/\s+/).filter(Boolean).forEach((w) => {
      const safe = w.replace(/&/g, "&amp;").replace(/</g, "&lt;");
      parts.push(`<span class="rw" aria-hidden="true"><span>${tag ? `<${tag}>${safe}</${tag}>` : safe}</span></span>`);
    });
  });
  el.innerHTML = parts.join(" ");
  el.dataset.split = "1";
  return el.querySelectorAll<HTMLElement>(".rw > span");
}

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll<HTMLElement>("[data-reveal-words]").forEach((el) => {
        const words = splitWords(el);
        gsap.fromTo(words, { yPercent: 120 }, {
          yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
      ScrollTrigger.batch("[data-fade]", {
        start: "top 88%", once: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.2, overwrite: true }),
      });
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const n = Number(el.dataset.parallax || 8);
        gsap.fromTo(el, { yPercent: -n }, {
          yPercent: n, ease: "none",
          scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set("[data-fade]", { opacity: 1 });
    });

    // magnético: só com mouse e sem reduced-motion
    const off: (() => void)[] = [];
    if (window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const strength = Number(el.dataset.magnetic || 0.3);
        const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * strength);
          yTo((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const leave = () => { xTo(0); yTo(0); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        off.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); gsap.set(el, { x: 0, y: 0 }); });
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => { mm.revert(); off.forEach((f) => f()); window.removeEventListener("load", refresh); };
  }, [pathname]);

  return null;
}
