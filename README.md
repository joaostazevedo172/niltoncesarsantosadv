# Nilton Cesar dos Santos · Sociedade Individual de Advocacia — site v2

Reconstrução completa do site, sobre a base visual do site **Seu Logotipo** (Web Estúdio BR): papel claro, tinta escura, Montserrat + Inter, eyebrow dourado, cards brancos, CTA escuro com briefing em etapas. O acento é o dourado da logo do escritório.

Next.js 16 (páginas estáticas) · GSAP + ScrollTrigger · Lenis · deploy na Vercel.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
```

## Onde mexer
- **Todo o conteúdo** (textos, contatos, OAB, áreas, FAQ, trajetória, metodologia): `lib/siteConfig.ts`
- **Cores, fontes, espaçamentos**: bloco `:root` de `app/globals.css`
- **Logo**: monograma vetorizado em `lib/monograma.ts` (e `public/brand/`)
- **Regras de animação e conteúdo**: `CLAUDE.md`

## O que tem
- Abertura com o monograma se desenhando traço a traço; ao rolar (desktop), a seção fica fixa, o fundo escurece, o monograma cresce e a frase de Sobral Pinto acende palavra a palavra. No celular e com "reduzir movimento", vira seção normal.
- Faixa com as 16 áreas, Sobre com foto (parallax), 16 áreas em cards com modal, Diferenciais (4 compromissos + 3 etapas), Missão/Visão/Valores, FAQ, briefing em 3 etapas que abre o WhatsApp com tudo organizado.
- Páginas: 16 áreas, Dr. Nilton, O escritório, Contato, Política de Privacidade (LGPD), Termos de Uso, blog (estrutura pronta, fora do Google até o 1º artigo).
- SEO: metadata e canonical por página, sitemap, robots, Open Graph gerado, JSON-LD `LegalService`/`Attorney` + `Person` + `BreadcrumbList` + `Service`; URLs do WordPress antigo redirecionam (308).
- Segurança: CSP, HSTS, X-Frame-Options, nosniff, Referrer/Permissions-Policy, COOP/CORP (`next.config.ts`); formulário sem servidor, com sanitização, limite de tamanho, honeypot e consentimento LGPD; links externos com `noopener noreferrer`; sem source maps em produção.

## Pendências do cliente (marcadas com PENDENTE)
1. Endereço do escritório, e-mail e horário (entram em `siteConfig.ts`; aparecem sozinhos no contato, rodapé e schema).
2. URL exata do LinkedIn.
3. Código de verificação do Google Search Console (`app/layout.tsx`).
