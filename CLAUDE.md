# Regras do projeto — Nilton Cesar dos Santos Advocacia

## Conteúdo
- Todo texto, contato, área, FAQ e dado legal vive em `lib/siteConfig.ts`. Componentes só leem de lá.
- Nada de promessa de resultado, preço, depoimento, ranking ou símbolo da OAB (Provimento 205/2021).
- Nunca inventar endereço, e-mail, horário, números ou credenciais: o que falta está marcado como PENDENTE.

## Animação
- Lenis no scroll, GSAP no movimento. Integração Lenis/ScrollTrigger só em `components/SmoothScroll.tsx`; nenhum outro componente cria Lenis.
- GSAP registrado uma vez em `lib/gsap.ts`. Componentes animados usam `useGSAP` com `scope` (ou `gsap.context`/`matchMedia` com revert no cleanup).
- Easings: família `power3` e `expo` (assinatura: expo.out = cubic-bezier(0.16, 1, 0.3, 1)).
- Entradas e saídas ≥ 0.6s (1.0–1.4s típico); stagger padrão 0.2s entre blocos e 0.08s entre palavras.
- Micro-interações (hover, foco, clique, acordeão, menu): 150–300ms.
- Só `transform` e `opacity` em scrubs e loops.
- Sempre `gsap.matchMedia()` com `prefers-reduced-motion`: estado final, sem deslocamento.
- Seções fullscreen usam `svh`/`dvh`, nunca `vh`. Pin do hero só acima de 900px.

## Design system
- Base visual: site Seu Logotipo (Web Estúdio BR): papel claro + seções alternadas, tinta escura, Montserrat 800 nos títulos, Inter no texto, eyebrow dourado acima dos títulos, cards brancos com borda fina, CTA escuro com briefing em etapas.
- Tokens só no `:root` de `app/globals.css`. Um acento: o dourado da logo (`--gold`, e `--gold-d` para texto pequeno).
