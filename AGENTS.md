<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# HB Tags — convenções do projeto

UI em português. Stack: Next.js (App Router) + React + Tailwind v4 + componentes em `components/ui` (Base UI / shadcn).

## Design tokens

Definidos em `app/globals.css`:

- `--blush: #F4E6E6` — hero / seções suaves (`bg-blush`)
- `--cream` — fundo geral da landing
- `--brand` / `--brand-accent` / `--brand-deep` — bordo e variantes
- Tipografia: Manrope (sans) + Fraunces (`font-heading`)

Evitar temas genéricos (roxo default, cream+terracotta genérico AI). Seguir a identidade bordo + blush.

## Landing

- Componentes em `components/landing/`.
- Página: `app/page.tsx`.
- **Produtos (fotos reais):** `public/assets/` — Padrão 1 / Infantil: `pulseira.JPG` (+ `pulseira-padrao1-preta.JPG`); Padrão 2: `pulseira-padrao*.JPG` (+ `pulseira-padrao2-preta.JPG`); Premium: `pulseira-premium.JPG`; Pet: `tag-pet.png`.
- **Lifestyle / banner:** `public/landing/` — preferir `*-new.jpeg` quando existir; banner principal: `banner-principal.jpeg`.
- Cinco seções de compra: Padrão 1 (`#pedido`), Padrão 2 (`#padrao-2`), Infantil (`#infantil`), Premium, Tag Pet. Padrão 1/2 têm seletor de cor (vermelha/preta).
- Padrão 2 vermelha: carrossel autoplay (`product-standard-carousel.tsx`) em card branco; preta: foto única.
- Premium e Pet: foto em card branco; CTAs de compra usam `PresaleCta` quando pré-venda off.
- Specs: `components/landing/specs.tsx` (5 modelos).
- Trust bar: faixa marquee infinita (`animate-trust-marquee` ~45s, gap largo); **não** envolver em `Reveal`.

## Hero e header

- Header: fundo blush transparente; layout menu | logo branca em pill bordo | user + sacola. Sem “Fazer pedido” no header.
- Hero: copy “Segurança para quem você ama…”; CTA único “Fazer pedido” → `#pedido`; banner em **círculo** com fundo branco da foto + halo de destaque (não forçar remoção de fundo / SVG de foto).

## Pré-venda e newsletter

Flags em `lib/presale.ts`:

- `PRESALE_AVAILABLE` — checkout/pedido real.
- `NEWSLETTER_AVAILABLE` — formulário de e-mail.

Enquanto `PRESALE_AVAILABLE === false`:

- CTAs de **compra** (Padrão 1/2, Infantil, Premium, Tag Pet) via `PresaleCta` abrem WhatsApp (pré-venda); Padrão 1/2 incluem a cor escolhida na mensagem.
- Hero / header / FAQ / footer “Fazer pedido” (e equivalentes) **navegam** para `#pedido` — não desabilitar.

Enquanto `NEWSLETTER_AVAILABLE === false`, a seção newsletter mostra CTA **Falar no WhatsApp** (mesmo número / `presaleWhatsAppHref`), não formulário “Em breve”.

## Animações (`Reveal`)

- `IntersectionObserver` + classes `tw-animate-css`.
- Respeitar `prefers-reduced-motion`.
- **Não** envolver seções full-bleed escuras (`bg-brand`, `bg-brand-deep`) com `Reveal` que aplica `opacity-0` no wrapper (parece “sem fundo”). Animar só o conteúdo interno.

## Produto (copy)

- Preço: **valor único** (não “valor fixo”). PVC (Padrão 1/2/Infantil): R$ 69,90.
- Padrão 1: PVC faixa plana, adulto, vermelha/preta.
- Padrão 2: PVC com **área redonda**, adulto, vermelha/preta.
- Infantil: PVC vermelha (mesma foto `pulseira.JPG`), tamanho infantil.
- Premium: **silicone** preto + placa aço inoxidável, ajustável — nunca “couro”.
- Tag Pet: formato osso, **Em breve**.
- FAQ (temporário): alteração de dados via suporte `contato@hbtags.com.br` até a edição na conta existir.

## Imagens

- Preferir fotos reais fornecidas pelo time.
- Não gerar placeholders esquemáticos em Python para produção.
- GenerateImage / assets reais quando precisar substituir lifestyle.

## Código

- Preferir padrões já usados no repo (Button com `render={<a />}`, Sheets, etc.).
- Não criar commits nem editar planos `.cursor/plans` a menos que o usuário peça.
- Não inventar APIs Next antigas — ler docs locais em `node_modules/next/dist/docs/`.
