# Veste Copa + Álbum 2026 — Histórico Completo da Conversa

> Documento de backup gerado em 2026-05-16. Guarda 100% do contexto do projeto
> pra retomar mesmo que o app seja reinstalado / ambiente resetado.

---

## 🎯 RESUMO DO PROJETO

Dois e-commerces mobile-first construídos no mesmo projeto Next.js, no repositório
`dosedegrowth-design/aniversariomarina`, branch `claude/analyze-competitor-site-UjANq`.

1. **Veste Copa** — loja de camisas da Seleção Brasileira (raiz `/`)
2. **Álbum 2026** — loja de álbum + figurinhas Panini Copa 2026 (rota `/album`)

Objetivo do dono: anunciar os dois no ar e "ganhar muito dinheiro". 🇧🇷

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · Sonner (toasts) · TypeScript.

---

## 📖 LINHA DO TEMPO DA CONVERSA (o que foi pedido e feito)

### 1. Análise do concorrente (camisas)
- Usuário pediu pra analisar o concorrente **lojavestebrasil.com.br** (mobile).
- Concorrente: loja Shopify 100% dedicada a camisas da Seleção (atuais + retrô + infantil),
  descontos agressivos (55-65% off), urgência/escassez, frete grátis, "entrega garantida".
- **Fraquezas identificadas** (= oportunidades): sem prova social/reviews, menu enorme ruim no
  mobile, footer pobre, countdown quebrado, sem WhatsApp visível, sem storytelling, sem cross-sell.

### 2. Decisões iniciais do dono
- Nome da loja: **Veste Copa**
- MVP: **5 camisetas**
- Pagamento: **Mercado Pago** (credenciais viriam depois)
- Adaptar o repo existente (era um RSVP de aniversário — "Piquenique da Marina").

### 3. Construção do Veste Copa
- Removido tudo do RSVP. Criado design system verde profundo + ouro + creme, mobile-first.
- 5 SKUs, home (hero, catálogo, prova social, CTA), página de produto, carrinho, checkout 3 passos.
- WhatsApp **só como fallback** se pagamento falhar (decisão explícita do dono: foco 100% em compra no site).

### 4. Problemas de deploy (importante!)
- **git push está BLOQUEADO** — o GitHub App do ambiente só tem permissão de leitura (403).
  Todos os commits ficam locais. Pra destravar: dono precisa dar `Contents: write` ao GitHub App.
- GitHub MCP `push_files`/`create_branch` também dão 403.
- Deploy foi feito via **Vercel CLI com token** que o dono colou no chat (depois revogado).
- Site ficou no ar em: **https://veste-copa-deploy.vercel.app** (conta "rohisrael123-7426s-projects").

### 5. Ajustes pedidos pelo dono (todos aplicados no Veste Copa)
- Pop-up de 10% off aparece após 10 segundos → **exige e-mail** antes de revelar o cupom `VESTE10`.
- Frete grátis o site todo; **popup "ganhou frete grátis"** ao focar/clicar no campo de CEP (sem cotar).
- Todas as camisas entre **R$ 129,99 e R$ 159,99**. Tamanhos só **P, M, G, GG** (XGG removido).
- Entrega **7 a 10 dias**.
- Hero: "Copa 2026 · **ESTOQUE LIMITADO**" com estoque limitado em **vermelho neon piscando**.
- Badge de % de desconto **saiu de cima da imagem** da camisa (cobria as frases) → foi pro bloco de preço.
- Badges/chips nas camisas **menores e discretos** (não cobrir fotos reais no futuro).
- Ticker do topo **colorido** (ouro/vermelho/verde-claro/creme) e **acelerado** (chegou a 5s de duração).
- **Desconto progressivo por quantidade** no carrinho: 1=0%, 2=5%, 3=10%, 4=15%, 5+=20% (teto).
- **Tons de verde alternados** por seção da home (classes tone-1 a tone-6).
- Menu hambúrguer **funcional** (drawer lateral).
- Páginas extras: `/rastreio`, `/trocas`, `/contato`.

### 6. Teste paralelo: Álbum 2026 (figurinhas)
- Dono pediu, "só um teste", pra criar outro site inspirado em **maravilhasdolar.com/copa-do-mundo-2026**
  (álbum Panini + figurinhas + acessórios Brasil, cupom BEMVINDO -R$10 acima de R$199) com visual
  moderno estilo readdy.ai.
- Primeiro foi criado como projeto separado, depois o dono pediu pra **colocar dentro do mesmo site**
  na rota `/album`, com a **mesma estética do Veste Copa** (dark verde + ouro) porque vai anunciar os dois.
- Álbum ficou **funcional**: home, produto, carrinho (com barra de progresso pro frete grátis),
  checkout 3 passos, sucesso, rastreio, trocas. Cupom **BEMVINDO** funcional. Cart isolado (storage
  key separada). Placeholder de Mercado Pago (mesma integração serve pros dois).
- 6 produtos: Álbum Capa Dura R$74,90 · Álbum Brochura R$24,90 · Envelope Figurinhas R$7 ·
  Bandeira Brasil R$15,99 · Varal Bandeirinhas R$9,99 · Tiara R$9,99.

### 7. Último ajuste pedido
- Trocar o cartão **amarelo** atrás de "COPA" (no topo/rodapé do Veste Copa) por **VERMELHO**
  pra dar contraste. ✅ Aplicado (bg-red-accent no header e footer).

### 8. RESET DO AMBIENTE (importante!)
- Entre sessões o ambiente foi resetado e **todo o código local voltou ao estado inicial (RSVP)**.
- Reconstruí 100% do projeto (Veste Copa + Álbum) a partir do histórico, já com o COPA vermelho.
- Build passou, tudo commitado localmente. **Falta só o deploy** (aguardando token Vercel novo).

---

## ⚠️ PENDÊNCIAS / PRÓXIMOS PASSOS

1. **Deploy pendente**: precisa de token Vercel novo (https://vercel.com/account/tokens).
   A conexão Vercel atual está logada na conta real do dono: **"Dose de Growth's projects"**
   (teamId `team_GaWhoY2x87qWTl9HlWZR8XpD`). Deploy por essa conta gera URL nova.
2. **Integração Mercado Pago** (o checkout é placeholder — função `pay()` simula). Dono vai cadastrar
   como **CPF** por enquanto, Checkout Pro, começando por Sandbox/teste. Vai passar 4 credenciais
   (Public Key + Access Token, teste e produção).
3. **Melhor Envio** — cálculo de frete real.
4. **Fotos/vídeos reais** dos produtos (hoje é SVG de camisa + emojis). Recomendado: **Cloudinary**
   ou um painel `/admin` no próprio site pra o dono subir sozinho.
5. **Domínio próprio**.
6. **Pixel Meta + GA4** pra tracking de conversão.
7. **Push pro GitHub** destravado (permissão `Contents: write` no GitHub App).
8. ⚠️ **Revogar tokens Vercel** que foram colados no chat.

---

## 🗂️ ESTRUTURA DE ARQUIVOS

```
src/
├── app/
│   ├── layout.tsx                       # Root layout Veste Copa (CartProvider + DiscountPopup + Toaster)
│   ├── globals.css                      # Design system (cores, tones, ticker, chip, animações)
│   ├── page.tsx                         # Home Veste Copa
│   ├── produto/[slug]/page.tsx          # Página de produto (SSG)
│   ├── produto/[slug]/product-detail.tsx
│   ├── carrinho/page.tsx                # Carrinho + desconto progressivo
│   ├── checkout/page.tsx                # Checkout 3 passos + cupom VESTE10
│   ├── checkout/sucesso/page.tsx
│   ├── rastreio/page.tsx
│   ├── trocas/page.tsx
│   ├── contato/page.tsx
│   └── album/                           # === ÁLBUM 2026 ===
│       ├── layout.tsx                   # AlbumCartProvider + Toaster
│       ├── page.tsx                     # Home Álbum
│       ├── produto/[slug]/page.tsx
│       ├── produto/[slug]/product-detail.tsx
│       ├── carrinho/page.tsx            # Carrinho + barra progresso frete grátis
│       ├── checkout/page.tsx            # Checkout 3 passos + cupom BEMVINDO
│       ├── checkout/sucesso/page.tsx
│       ├── rastreio/page.tsx
│       └── trocas/page.tsx
├── components/
│   ├── header.tsx                       # Header Veste Copa (COPA em VERMELHO) + ticker + drawer
│   ├── footer.tsx                       # Footer Veste Copa (COPA em VERMELHO)
│   ├── product-card.tsx
│   ├── jersey-art.tsx                   # SVG placeholder da camisa
│   ├── discount-popup.tsx               # Popup 10% off (email obrigatório)
│   ├── album-header.tsx                 # Header Álbum + ticker + drawer
│   ├── album-footer.tsx
│   └── album-product-card.tsx
└── lib/
    ├── products.ts                      # Catálogo Veste Copa (5 SKUs) + cupom + desconto progressivo
    ├── cart.tsx                         # Cart Veste Copa (useSyncExternalStore + localStorage)
    ├── album-products.ts                # Catálogo Álbum (6 produtos) + cupom BEMVINDO
    └── album-cart.tsx                   # Cart Álbum (storage key separada)
```

---

## 🎨 DESIGN SYSTEM (globals.css)

**Cores Veste Copa:** verde profundo `#0B1F17`, verde mid `#14352A`, linha `#1E4A38`,
ouro `#E9B948`, ouro soft `#F2D27E`, creme `#F5F1E6`, vermelho `#B91C1C`.

**Cores Brasil (Álbum):** amarelo `#FFD500`, verde `#009C3B`, azul `#002776`, rosa `#FF3D7F`.

**Fontes:** Bebas Neue (display/títulos) + Inter (corpo).

**Classes chave:** `.bg-stadium`, `.tone-1`…`.tone-6` (fundo verde alternado), `.chip` (badge
mini 9px), `.animate-ticker` (5s), `.animate-pulse-soft`, `.card-lift`, `.text-shadow-gold`,
`.animate-pop-in` (celebração frete grátis).

---

## 💰 REGRAS DE NEGÓCIO

**Veste Copa:**
- Preços: Brasil I 2026 R$159,99 · Brasil II Jordan R$159,99 · Retrô 1994 R$139,99 ·
  Retrô 2002 R$149,99 · Edição Cristo R$129,99.
- Cupom **VESTE10** = 10% off (aplicado no checkout).
- PIX = 10% off. Cartão até 12x. Boleto.
- Desconto progressivo por qtd: 1=0%, 2=5%, 3=10%, 4=15%, 5+=20% (funções `qtyDiscountRate`, `nextQtyTier`).
- Frete grátis Brasil todo. Entrega 7 a 10 dias.

**Álbum 2026:**
- Cupom **BEMVINDO** = R$10 off acima de R$199 (`COUPON = { code, off:10, min:199 }`).
- Frete grátis acima de R$199, senão R$12,90. Entrega 5 a 10 dias.
- PIX 10% off, cartão 12x, boleto.

---

## 🔌 INTEGRAÇÃO MERCADO PAGO (como plugar)

O checkout é placeholder. A função `pay()` em `checkout/page.tsx` (dos dois sites) simula:
```
await new Promise((r) => setTimeout(r, 1400));
const ok = Math.random() > 0.15;  // simula falha ocasional
```
Quando vierem as credenciais:
1. `npm i mercadopago`
2. Criar `src/app/api/checkout/route.ts` que chama a API do MP (Checkout Pro → cria preferência).
3. Trocar o placeholder de `pay()` por `fetch("/api/checkout", ...)` e redirecionar pro init_point.
4. Criar `src/app/api/webhooks/mercadopago/route.ts` pra receber confirmação e atualizar status.
5. Guardar credenciais em variáveis de ambiente na Vercel (nunca no código).

A MESMA integração serve pros dois sites (Veste Copa e Álbum).

---

## 🌐 DEPLOY

- Comando usado: `vercel deploy --yes --prod --scope <time> --token <TOKEN>` a partir de uma cópia
  limpa do projeto (sem node_modules/.next/.git).
- URL que estava no ar: **https://veste-copa-deploy.vercel.app** (com `/album` pro segundo site).
- Essa URL estava na conta "rohisrael123-7426s-projects" (token antigo, revogado).
- A conexão Vercel MCP atual é da conta **"Dose de Growth's projects"** → novo deploy = URL nova.

---

## 📌 ESTADO ATUAL (2026-05-16)

- ✅ Código 100% reconstruído após reset (Veste Copa + Álbum).
- ✅ COPA em cartão VERMELHO aplicado (header + footer).
- ✅ Build passa limpo. Commit local feito (autor corrigido pra noreply@anthropic.com).
- ⏳ Deploy pendente (aguardando token Vercel novo da conta Dose de Growth).
- ⚠️ git push pro GitHub segue bloqueado (permissão do App).
