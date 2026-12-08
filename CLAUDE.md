# CLAUDE.md — Portfólio pessoal

Este arquivo define a identidade visual, a estrutura e a ordem de implementação do projeto. Siga-o em toda tarefa de UI. Quando algo não estiver coberto aqui, escolha a opção mais coerente com o que já está descrito e não invente estilos novos.

## Visão geral

- **O que é:** portfólio pessoal de **Antonio Carlos**, Desenvolvedor Web (FullStack + IA), freelancer em Maceió-AL, programando desde 2024.
- **Repositório:** https://github.com/devantonio27/meu-portfolio (público, branch `main`).
- **Idioma do conteúdo:** português do Brasil (`<html lang="pt-BR">`).
- **Referência de design:** "Developer Portfolio Website – Akib Zawayed" (Dribbble). Seguimos o **sistema visual** dele (cores, tipografia, ritmo claro/escuro, componentes e movimento) com **conteúdo 100% próprio**.
- **Ritmo do site:** seções **claras** (Paper, com brilho pêssego) alternando com seções **escuras** (Night). O laranja é o único acento.
- **Stack:** React + Vite + Tailwind CSS (detalhes em "Stack e organização").

## Stack e organização

- **Base:** **React Router v7 em modo framework** (roda sobre Vite) + React + TypeScript + **Tailwind CSS v4** (`@tailwindcss/vite`).
- **Renderização: prerender estático.** Em `react-router.config.ts`, defina `ssr: false` e `prerender` com a lista de rotas: `/` e cada `/projetos/:slug`, gerada a partir de `src/data/projects`. Cada página sai do build como HTML pronto, com o próprio `<title>`, `description` e Open Graph, definidos no `export function meta()` de cada rota. Assim as prévias no LinkedIn, WhatsApp e Slack funcionam. O resultado é um site estático em `build/client`, sem servidor.
- **Rotas:** home (`/`) e páginas de projeto (`/projetos/:slug`). Dados de cada projeto via `loader` (que roda no build) a partir de `src/data/projects/*.ts`.
- **Movimento:** `gsap` (ScrollTrigger e SplitText) com `@gsap/react` (`useGSAP`) e `lenis` para a rolagem suave. Sincronize o Lenis com o ScrollTrigger num único provider.
- **Fontes:** `@fontsource/space-grotesk`, `@fontsource/inter` e `@fontsource/geist-mono`, auto-hospedadas e importadas em `src/root.tsx` (o modo framework não tem `main.tsx`).
- **Ícones:** `lucide-react` para os ícones de traço (setas, menu, fechar, check) com `strokeWidth` de 2 a 2.5. `simple-icons` para os logos oficiais das tecnologias (selos do hero, pílulas de stack, "Construído com"). Não use outras bibliotecas de ícones nem emoji.
- **Variantes de componentes:** `clsx` + `tailwind-merge`, combinados num helper `cn()` em `src/lib/cn.ts`. Todo componente de UI aceita `className` e o mescla com `cn()`.
- **Imagens:** `vite-imagetools` para gerar AVIF + WebP em várias larguras. Importe com `?w=480;960;1440&format=avif;webp&as=picture` e renderize com um componente `<Picture>` em `src/components/ui/`. O retrato do hero leva `fetchpriority="high"`; as demais imagens, `loading="lazy"`.
- **Agendamento e contato:** o botão "Agendar conversa" aponta para [Cal.com ou Calendly — DEFINIR] (hoje é um `mailto:`), e o link fica em `bookingUrl` no `src/data/profile.ts`. Se houver formulário de contato, use **Formspree**, com o endpoint em variável de ambiente (`VITE_FORMSPREE_ID`), validação nativa, `label` em todos os campos e mensagens de sucesso e erro acessíveis (`aria-live`).
- **Qualidade de código:** ESLint (config do template Vite + `eslint-plugin-react-hooks` + `eslint-plugin-jsx-a11y`) e Prettier com `prettier-plugin-tailwindcss` para ordenar as classes. Scripts `lint` e `format` no `package.json`. Não faça commit com erros de lint.
- **Fase 2 (opcional):** `three` para o retrato em pixels do hero.
- **Deploy:** Vercel, como site estático publicando `build/client`. Imagem de Open Graph de 1200×630 por página em `public/og/`.

Estrutura **real** (o projeto usa `appDirectory: "src"` em `react-router.config.ts`; alias `~/` aponta para `src/`):

```
src/
  root.tsx, routes.ts, index.css, env.d.ts   ← layout raiz, rotas, tokens (@theme), tipo do ?as=picture
  routes/                             ← home.tsx, projeto.tsx (meta, loader)
  components/ui/                      ← Button, Pill, Eyebrow, MonoLabel, Container, Picture, TechBadge, TechPill, BuiltWithCard
  components/layout/                  ← Header, Dock, FullscreenMenu, Footer, Curtain
  sections/                           ← Hero, About, Specialty, Works, Experience, Process, Reviews, Contact
  data/                               ← profile, about, specialty, stack, experience, process, reviews, projects/*.ts
  hooks/                              ← useLenis (LenisProvider), useActiveSection, useLocalTime
  lib/                                ← cn.ts
  assets/                             ← imagens importadas via vite-imagetools (retrato-bracos.webp, sobre-notebook.webp, retrato.webp)
public/images/                        ← cópias das imagens + masters PNG (os PNG não estão no git)
```

## Estado atual (atualizado em 2026-12-02)

**Todas as etapas 0 a 11 estão implementadas**, com conteúdo real onde existe e placeholders `[ASSIM]` onde falta. Typecheck, ESLint, Prettier e `npm run build` passam; o prerender gera `/`, `/projetos/fitia` e `/projetos/bewear`. Cada etapa foi commitada de forma atômica (Conventional Commits em português, com `Co-Authored-By`) e enviada ao `origin/main`.

| Etapa             | Status     | Observação                                                                                                                                                                |
| ----------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 Base            | feito      | React Router v7 framework, Tailwind v4, tokens, Lenis+ScrollTrigger, UI base                                                                                              |
| 1 Hero            | feito      | usa **só** o retrato de braços cruzados (`retrato-bracos.webp`); o retrato antigo foi descartado do hero                                                                  |
| 2 Sobre + Números | feito      | foto `sobre-notebook.webp` (já P&B, no lugar do `retrato-pb.webp` provisório); botão "Ver projetos" no lugar de "Ver avaliações"                                          |
| 3 Especialização  | feito      | eyebrow "02 — Especialidade"; usa `retrato.webp` no card pequeno                                                                                                          |
| 4 Projetos        | feito      | FitIA (2026) e Bewear (2025), projetos autorais com capas do Figma (`src/data/projects/covers.ts`); pilha com `position: sticky` + escala via ScrollTrigger (não usa pin) |
| 5 Estudo de caso  | feito      | `/projetos/:slug`; links "Visitar site" e "Ver código"                                                                                                                    |
| 6 Experiência     | feito      | 1 linha real: 2024 — Atual · Desenvolvedor Web · @Freelancer                                                                                                              |
| 7 Processo        | feito      | 4 etapas, pílulas, card "Construído com" (tecnologias do próprio site)                                                                                                    |
| 8 Avaliações      | **oculta** | `Reviews` retorna `null` enquanto `src/data/reviews.ts` estiver vazio. Nunca inventar depoimentos                                                                         |
| 9 Contato         | feito      | botão "Agendar conversa" faz `mailto:` até existir Cal.com/Calendly                                                                                                       |
| 10 Menu           | feito      | `role="dialog"`, Esc fecha, foco preso (inclui o botão do header), foco volta ao botão; sem item "Avaliações" enquanto a seção estiver oculta                             |
| 11 Rodapé         | feito      | links do dock, LinkedIn, GitHub, e-mail, © e hora local                                                                                                                   |

Transição de cortina entre páginas: `Curtain` usa `useNavigation`. Como os dados do prerender carregam rápido, ela pode aparecer só por um instante; precisa de validação visual.

### Dados reais já definidos (`src/data/`)

- **Nome:** Antonio Carlos · **Handle do logo:** `antonio.dev` · **Cargo:** Desenvolvedor Web · **Empresa:** Freelancer · **Desde:** 2024 · **Cidade:** Maceió-AL · **Especialidade (2ª linha do hero):** "FullStack Web".
- **E-mail público:** antoniodev2709@gmail.com (o usuário autorizou expor). **GitHub:** github.com/devantonio27. **LinkedIn:** linkedin.com/in/antonio-carlos-melo-b542a7281. Só LinkedIn, GitHub e e-mail são exibidos; não adicionar Instagram/Behance. **WhatsApp:** (82) 9 9952-7183 (`whatsappUrl` = `https://wa.me/5582999527183`, autorizado pelo usuário); os botões "Vamos conversar" (header) e "Agendar conversa" (menu e contato, via `bookingUrl`) levam para ele.
- **Números da seção Sobre (fornecidos pelo usuário, não alterar nem inventar outros):** `2024` Início na programação · `Full Stack + IA` Áreas de atuação (laranja) · `21+` Tecnologias e ferramentas · `2+` Anos de estudo e prática.
- **Stack** (`stack.ts`, 13 itens em 4 grupos): Frontend (TypeScript, React); Backend (Node.js, Python, FastAPI, REST APIs); Banco e ferramentas (PostgreSQL, Git, GitHub, Docker); IA (LLMs, RAG, Tool Calling). O usuário removeu HTML5, CSS3, JavaScript, Next.js, Fastify, Prisma, Gemini API e Prompt Engineering; não readicionar (as tags dos projetos podem citá-las). Selos do hero (`heroBadges`) e `builtWith` ficam no mesmo arquivo.
- **Textos escritos pelo assistente** (editáveis): parágrafo do hero, seção Sobre ("Do primeiro rascunho ao deploy."), parágrafo da Especialidade, descrições do Processo, linha de serviços do Contato.

### Pendências (precisam do usuário)

- Link de agenda (Cal.com ou Calendly) em `bookingUrl` (hoje aponta para o WhatsApp); `blogUrl` (hoje `#`).
- `[PRAZO MÉDIO]` no Contato; depoimentos reais; imagens Open Graph 1200×630 em `public/og/` (as meta tags já apontam para `/og/home.png` e `/og/<slug>.png`).
- Validar em celular e em tela larga (só foi conferido em ~1090px); rodar Lighthouse (meta: >90) e revisão de acessibilidade.
- Fase 2 opcional: retrato em pixels com Three.js.
- Deploy na Vercel (publicar `build/client`).

## Gotchas técnicos (aprendidos na implementação)

- **`cn()` precisa conhecer os tamanhos customizados do tema.** `src/lib/cn.ts` usa `extendTailwindMerge` com `text-hero-name|hero-role|section-xl|section-md|number|menu`; sem isso, `text-orange` apaga o tamanho. Ao criar um novo `--text-*` no `@theme`, adicione-o ali.
- **ESLint fixo na v9**: `eslint-plugin-jsx-a11y` ainda não suporta a v10.
- **Sem `vite-tsconfig-paths`**: o Vite resolve o alias com `resolve.tsconfigPaths: true`.
- **Imagens**: o `vite-imagetools` só processa imagens importadas de `src/` (por isso `src/assets/`). Tipos do `?as=picture` estão em `src/env.d.ts`. Os masters PNG em `public/images/` não são versionados.
- **`meta()` do React Router v7** recebe `loaderData` (não `data`).
- **Z-index**: Header `z-[50]` (vira `fixed` com o menu aberto), menu `z-[45]`, Dock `z-50` (não renderiza com o menu aberto), Curtain `z-[60]`. O Dock ganhou borda `white/12` para contraste sobre seções escuras.
- **Scripts**: `npm run dev` (use `--port` se precisar), `build`, `typecheck` (`react-router typegen && tsc`), `lint`, `format`. Rode `npx prettier --write src` antes de commitar.
- **Windows/Git Bash**: heredocs muito grandes no Bash tool podem falhar; prefira a ferramenta Write para criar arquivos.
- **Commits**: atômicos, um por unidade lógica, mensagem em português no padrão `feat:`/`fix:`/`chore:`/`docs:`, terminando com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. Não commitar `.env`, `build/`, `.react-router/` nem os PNG masters.

Regras de código:

- Uma seção corresponde a um componente em `src/sections/`. Todo o conteúdo vem de `src/data/`, nunca escrito direto no JSX.
- Estilize com classes Tailwind usando os tokens do `@theme`. Não use hex soltos nas classes (`bg-[#...]`).
- Animações ficam dentro de `useGSAP` com escopo no ref da seção. Respeite `prefers-reduced-motion` com `gsap.matchMedia()`.
- Componentes acessíveis: `button` para ações, `a`/`Link` para navegação.

## Referências (fonte da verdade)

1. **Protótipo aprovado do hero:** https://claude.ai/artifact/Cid2vQXr8937UzGT6fL6Hf (artboard **"Hero – Profissional"**). O artboard "Hero – Desktop (glow)" está **descartado**.
2. **Referência das demais seções:** a especificação de cada seção, mais abaixo neste arquivo.
3. Se o protótipo e este arquivo divergirem, **o protótipo vence**. Avise a divergência para que este arquivo seja atualizado.
4. Os links são privados. Se você não conseguir abri-los, este arquivo descreve tudo o que é necessário.

## Paleta (oficial da referência)

| Token        | Nome     | Hex       | Uso                                                                                                                |
| ------------ | -------- | --------- | ------------------------------------------------------------------------------------------------------------------ |
| `--orange`   | Orange   | `#FB6007` | Único acento: marcadores, palavra de destaque, link ativo, sublinhado pontilhado, botão "Agendar conversa", brilho |
| `--night`    | Night    | `#0B0B0C` | Fundo das seções escuras, menu em tela cheia                                                                       |
| `--graphite` | Graphite | `#141414` | Texto principal no claro, botões primários, dock, cards no escuro                                                  |
| `--slate`    | Slate    | `#5F6567` | Texto secundário no claro                                                                                          |
| `--mist`     | Mist     | `#A8ABAC` | Texto secundário no escuro, divisórias                                                                             |
| `--paper`    | Paper    | `#E9E9E7` | Fundo das seções claras                                                                                            |
| `--white`    | —        | `#FFFFFF` | Cards e pílulas no claro, texto no escuro                                                                          |
| `--peach`    | —        | `#F8AB7C` | Brilho atrás do retrato e degradês quentes                                                                         |
| `--warm`     | —        | `#EFE5DD` | Tom quente do hero, entre Paper e o brilho                                                                         |

```css
:root {
  --orange: #fb6007;
  --night: #0b0b0c;
  --graphite: #141414;
  --slate: #5f6567;
  --mist: #a8abac;
  --paper: #e9e9e7;
  --white: #ffffff;
  --peach: #f8ab7c;
  --warm: #efe5dd;

  --hero-bg: linear-gradient(180deg, #f4eee9 0%, var(--warm) 55%, #eadbd0 100%);
  --hero-glow: radial-gradient(
    ellipse 30% 42% at 50% 74%,
    rgba(251, 96, 7, 0.72) 0%,
    rgba(248, 171, 124, 0.55) 38%,
    rgba(248, 171, 124, 0) 72%
  );
  --dark-glow: radial-gradient(
    ellipse 50% 40% at 50% 100%,
    rgba(251, 96, 7, 0.45),
    transparent 70%
  );
  --line-light: rgba(20, 20, 20, 0.12);
  --line-dark: rgba(255, 255, 255, 0.12);
  --shadow-pill: 0 4px 16px rgba(20, 20, 20, 0.08);
  --shadow-card: 0 10px 40px rgba(20, 20, 20, 0.08);
}
```

No Tailwind v4, registre os tokens em `src/index.css` para gerar as classes (`bg-night`, `text-orange`, `font-display` etc.):

```css
@import "tailwindcss";

@theme {
  --color-orange: #fb6007;
  --color-night: #0b0b0c;
  --color-graphite: #141414;
  --color-slate: #5f6567;
  --color-mist: #a8abac;
  --color-paper: #e9e9e7;
  --color-peach: #f8ab7c;
  --color-warm: #efe5dd;

  --font-display: "Space Grotesk", sans-serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;

  --shadow-pill: 0 4px 16px rgba(20, 20, 20, 0.08);
  --shadow-card: 0 10px 40px rgba(20, 20, 20, 0.08);
}
```

### Regras de cor

- O laranja **nunca** leva texto branco em cima (cerca de 3:1, reprova WCAG AA). O botão laranja leva **texto `--night`**.
- Texto laranja só em tamanho grande (≥ 24px), como a palavra de destaque num título ("**Works**", "**Agende uma conversa.**") ou números grandes ("**Pro**").
- No claro, texto pequeno usa no mínimo `--slate`. No escuro, usa no mínimo `--mist`.
- Marcadores são **quadrados** (6–8px, sem border-radius).
- **Sublinhado pontilhado laranja** sob os números grandes, com `border-bottom: 2px dotted var(--orange)`.

## Tipografia (oficial da referência)

- **Space Grotesk:** display, ou seja, títulos, nome, números grandes, links do menu em tela cheia e logo.
- **Inter:** texto, interface, botões e parágrafos.
- **Geist Mono:** rótulos pequenos em caixa alta, como status, hora local, "Role para baixo", contadores e metadados.

| Uso                             | Fonte         | Tamanho                      | Peso    | Extra                                                              |
| ------------------------------- | ------------- | ---------------------------- | ------- | ------------------------------------------------------------------ |
| Nome no hero (linha 1)          | Space Grotesk | `clamp(60px, 10.4vw, 150px)` | 500     | ls −0.04em, lh 0.95                                                |
| Especialidade no hero (linha 2) | Space Grotesk | `clamp(46px, 8.6vw, 124px)`  | 300     | ls −0.032em, cor `--slate`                                         |
| Título de seção grande          | Space Grotesk | `clamp(48px, 7vw, 112px)`    | 500     | ls −0.04em, lh 0.95                                                |
| Título de seção médio           | Space Grotesk | `clamp(32px, 3.6vw, 52px)`   | 500     | ls −0.02em, lh 1.1                                                 |
| Números grandes                 | Space Grotesk | `clamp(48px, 5vw, 80px)`     | 400     | sublinhado pontilhado laranja                                      |
| Links do menu em tela cheia     | Space Grotesk | `clamp(40px, 6vw, 88px)`     | 400     | lh 1                                                               |
| Parágrafo de destaque           | Inter         | 20–24px                      | 400     | lh 1.45; trechos em `--mist` ou `--slate`                          |
| Parágrafo                       | Inter         | 14–16px                      | 400     | lh 1.6                                                             |
| Botões / nav / pílulas          | Inter         | 13–14px                      | 500     | —                                                                  |
| Rótulo mono                     | Geist Mono    | 11px                         | 400–500 | uppercase, ls 1px                                                  |
| Eyebrow de seção                | Geist Mono    | 11px                         | 500     | uppercase, ls 1.5px, com marcador quadrado laranja: `■ 01 — SOBRE` |

## Espaçamento e forma

- Container: largura máxima de 1320px e padding lateral de 48px (24px no celular).
- Espaço vertical entre seções: `clamp(96px, 12vw, 160px)`.
- Raios: pílulas, botões e dock `999px`; cards `20–28px`; mockups e imagens `16–20px`.
- Sombras sempre suaves. No escuro, nada de sombra: use bordas `--line-dark`.
- Textura de pontinhos (halftone) a cada 7px, visível só nas áreas de brilho.
- Grade sutil de linhas (`--line-light`, a cada 64px), opcional, como fundo decorativo das seções claras.

## Componentes globais

- **Dock (navegação principal):** pílula `--graphite` fixa na base, centralizada, `bottom: 28px`. Itens: **Oi. · Sobre · Projetos · Experiência · Contato · Blog ↗**. O item ativo é uma pílula branca com texto escuro e acompanha a seção visível.
- **Header:** logo (círculo escuro com quadrado laranja e `[seu.nome]` em Space Grotesk). No centro, rótulo mono "■ DISPONÍVEL PARA NOVOS PROJETOS · [CIDADE] [HH:MM] GMT−3", com a hora local ao vivo. À direita, botão "Vamos conversar ↗" e o botão de menu circular, que abre o menu em tela cheia.
- **Botão primário:** pílula `--graphite` com texto branco, Inter 14/500 e seta. No escuro, inverte: pílula branca com texto `--night`.
- **Botão de destaque:** pílula `--orange` com texto `--night`. Use apenas para "Agendar conversa ↗" no menu e no contato.
- **Link secundário:** texto sublinhado (offset 4px) com seta.
- **Pílula de status:** branca, com `--shadow-pill`, marcador quadrado laranja e texto 13/500.
- **Eyebrow de seção:** `■ 0N — NOME DA SEÇÃO` em Geist Mono, com o quadrado laranja.
- **Ícones:** apenas SVG inline com traço, sem emoji. Ícones de stack usam o logo oficial de cada tecnologia em SVG.

## Seções — especificação e ordem de implementação

**Implemente uma seção por vez, nesta ordem.** Cada seção só começa depois que a anterior estiver aprovada. Para cada seção: (1) prototipar no canvas, (2) aprovar, (3) implementar no código, (4) conferir desktop, celular e acessibilidade.

### Etapa 0 — Base do projeto

Criar o projeto (`npm create vite@latest -- --template react-ts`) e instalar Tailwind v4, react-router, gsap, @gsap/react, lenis, as @fontsource, lucide-react, simple-icons, clsx, tailwind-merge e vite-imagetools, além de ESLint (com jsx-a11y), Prettier e prettier-plugin-tailwindcss como dependências de desenvolvimento. Configurar `@theme`, o provider de Lenis + ScrollTrigger e as rotas. Implementar os componentes de UI (Container, Eyebrow, MonoLabel, Button, Pill), o Header e o Dock.

### Etapa 1 — Hero (claro) ✅ prototipado

Exatamente como o artboard "Hero – Profissional":

- Camadas: fundo `--hero-bg` + `--hero-glow` + pontinhos, depois o título, o retrato, as laterais, o header e o dock.
- Pílula de cargo ("■ [Cargo], [Empresa] · Desenvolvendo desde [ano]"), o nome e a especialidade.
- Retrato formal (`retrato.webp`) centralizado na base, com cerca de 620px de altura, na frente da segunda linha do título.
- Lateral esquerda: pílula "Disponível para novos projetos" e, embaixo, os selos de stack sobrepostos.
- Lateral direita: parágrafo curto, botão "Entrar em contato →" e link "Ver projetos ↓".
- Rótulos mono "ROLE PARA BAIXO" (com barrinha laranja) e "PORTFÓLIO ’[AA] — ’26".
- Opcional, numa fase 2: efeito de retrato em pixels (Three.js) e glitch em pixels no título, com a imagem estática como fallback.

### Etapa 2 — Sobre + Números (escuro, `--night`)

- **Esquerda:** foto em P&B (`retrato-pb.webp` provisório, até existir a foto sentado com o notebook) num card de raio 20px. Sobre a foto vão duas etiquetas mono escuras: `[SEU NOME]` no canto inferior esquerdo e `[CARGO]` no inferior direito.
- **Direita:** título "Olá, eu sou [Nome]" em Space Grotesk 500, branco. Abaixo, um parágrafo de destaque de 20–24px em branco, com o final em `--mist`. Depois, duas colunas de texto de 14px em `--mist`.
- Ações: pílula branca "Ver avaliações ↗" e link "Entrar em contato →".
- **Números:** quatro colunas separadas por divisórias `--line-dark`. Cada coluna tem um número grande em Space Grotesk, o sublinhado pontilhado laranja e uma legenda de 12px em `--mist`. Um dos números fica em laranja, por exemplo "[Nível]". Valores: `[ANO INÍCIO]`, `[Nº PLATAFORMAS]`, `[DESTAQUE]`, `[ANO]`. **Nunca invente números.**

### Etapa 3 — Especialização (claro, `--paper`)

- Eyebrow `■ 02 — ESPECIALIDADE` à esquerda e rótulo mono `[ÁREA 1] · [ÁREA 2]` à direita.
- Título médio em 2–3 linhas: "Especializado em [área] e [área]".
- Uma foto pequena (card de 160–200px) e, ao lado, um parágrafo de 15px em `--slate`.
- Uma linha de pílulas da stack, com o logo de cada tecnologia em SVG.

### Etapa 4 — Projetos selecionados (escuro, `--night`)

- Título grande em duas palavras: "Projetos" em branco e "**Selecionados**" em laranja, com o contador `0N` sobrescrito em mono. À direita, um parágrafo curto em `--mist`.
- **Cards empilhados com efeito sticky** (stacked cards): cada projeto ocupa a largura do container, com raio de 28px e fundo `--graphite`. Cada card tem:
  - Uma linha de metadados em mono: `01 / 0N`, tags em pílulas com borda `--line-dark` e o ano à direita.
  - Um mockup grande (notebook + celular) com `--dark-glow` laranja por trás.
  - Rodapé com categoria em mono laranja (`SHOPIFY · CLIENTE.COM`), nome do projeto em Space Grotesk 40px e descrição em `--mist`.
- Ao rolar, cada card fica preso no topo e o próximo sobe por cima (GSAP ScrollTrigger com pin), com uma leve redução de escala no card de trás.

### Etapa 5 — Página de projeto / estudo de caso (claro)

- Uma página por projeto (`/projetos/[slug]`).
- No topo: eyebrow `■ (01/0N) ESTUDO DE CASO — [PLATAFORMA]`, nome do projeto enorme (título grande) e um subtítulo de 24px.
- Grade de metadados em 5 colunas: Serviços · Cliente · Ano · Plataforma · Site ↗. Rótulo em mono `--slate` e valor em Inter 14/500.
- Fundo `--hero-bg` com o brilho pêssego no canto superior direito.
- Transição de cortina entre as páginas. Os dados de cada projeto ficam em um arquivo por projeto.

### Etapa 6 — Experiência (claro)

- Card branco grande (raio 28px, `--shadow-card`) com o título "Experiência" em Space Grotesk.
- Linhas em tabela: período (mono, `--slate`) · cargo (Inter 15/500) · empresa (`--slate`, com @). Divisórias `--line-light` entre as linhas. No hover, a linha recebe um fundo `--paper`.

### Etapa 7 — Stack / Como eu trabalho (claro)

- Processo em quatro etapas ligadas por uma linha tracejada: **Direção → Interface → Desenvolvimento → Entrega**. Cada etapa tem um ícone num quadrado branco de 48px e raio 14px; a etapa ativa fica com fundo laranja e ícone `--night`.
- Abaixo, pílulas brancas com o logo e o nome de cada tecnologia.
- Card "Construído com": uma lista com o logo, o nome e uma linha de descrição de cada tecnologia.

### Etapa 8 — Avaliações (claro ou escuro, a definir no protótipo)

- Cards de depoimentos **reais**, com nome, cargo e empresa. Se ainda não houver depoimentos, a seção fica oculta. **Nunca invente depoimentos.**

### Etapa 9 — Contato / CTA final (claro, `--white` ou `--paper`)

- Título grande em 3–4 linhas: "Precisa de um desenvolvedor para o seu projeto? **Agende uma conversa.**", com a última frase em laranja.
- Botão primário "Agendar conversa" e uma pílula com borda contendo o e-mail ou o site.
- Rótulo mono com serviços e prazos: `[SERVIÇO] · [SERVIÇO] · [SERVIÇO]` / `[PRAZO MÉDIO] · O CÓDIGO É SEU`.
- À direita, uma composição de cards flutuantes levemente rotacionados (resumo da Experiência + "Construído com") e um elemento gráfico laranja grande saindo pela borda.

### Etapa 10 — Menu em tela cheia (escuro)

- Abre pelo botão de menu do header, com fundo `--night`.
- Esquerda: links enormes em Space Grotesk, cada um com um número mono sobrescrito (`01`…`07`). Itens: Início, Sobre, Projetos, Experiência, Avaliações, Contato, Blog ↗. O item atual fica em laranja.
- Direita: os blocos "DIGA OLÁ" (e-mails), "EM OUTROS LUGARES" (LinkedIn, GitHub, Behance, Instagram) e o botão de destaque laranja "Agendar conversa ↗".
- O header continua visível, e o botão de menu vira um "×". Fecha com Esc, prende o foco dentro do menu e devolve o foco ao fechar.

### Etapa 11 — Rodapé (escuro)

- Fundo `--night`: logo, links do dock, redes, "© [ANO] [NOME]" e o rótulo mono com a hora local.

## Imagens

- `public/images/retrato.webp` (master `retrato.png`): retrato formal com fundo transparente, para o hero. Não recorte os ombros nem coloque em caixa.
- `public/images/retrato-pb.webp`: retrato em P&B no estúdio, provisório para a seção Sobre. Será substituído pela foto sentado com o notebook, gerada fora do projeto. Essa foto deve preservar o rosto original com fidelidade total.
- Mockups de projetos: [ENVIAR] para cada projeto (notebook + celular).
- As fotos com óculos laranja estão **descartadas**.
- Use `fetchpriority="high"` no retrato do hero, `width`/`height` explícitos, `alt` descritivo, WebP/AVIF e `srcset`.

## Movimento

- Use **Lenis** para a rolagem suave e **GSAP + ScrollTrigger + SplitText**.
- Títulos se revelam por linha ou palavra com máscara (subindo 100% para 0). Parágrafos fazem fade e sobem 20px.
- Os cards de projeto ficam presos (pin) e empilhados.
- Os números contam de 0 até o valor ao entrar na tela.
- Transição de cortina entre páginas.
- O dock e o menu destacam a seção atual.
- Meta: cerca de 60fps. Anime só `transform` e `opacity`.
- Respeite `prefers-reduced-motion`: sem pin nem parallax, apenas opacidade.

## Acessibilidade e qualidade

- Use elementos reais (`a`, `button`, `nav`, `label`). Área de toque ≥ 44px. Foco visível com outline de 2px `--orange` e offset de 3px.
- Contraste AA em todo texto (veja as regras de cor).
- O menu em tela cheia e os diálogos prendem o foco e fecham com Esc.
- Meta: Lighthouse acima de 90 em Performance, Acessibilidade e SEO. Inclua Open Graph com o retrato.

## Não faça

- Não use cores fora da paleta, como vinho, bege como cor de fundo das seções ou um laranja diferente de `#FB6007`.
- Não use fontes além de Space Grotesk, Inter e Geist Mono.
- Não use texto branco sobre laranja nem texto laranja pequeno.
- Não use bolinhas como marcadores: o padrão é quadrado.
- Não copie da referência o mascote em pixel, o nome, o logo, os textos, os clientes ou os números.
- Não use lorem ipsum, números inventados nem depoimentos inventados. Use placeholders `[ASSIM]`.
- Não use emoji como ícone nem sombras pesadas.

## Placeholders pendentes

`[SEU NOME]`, `[seu.nome]`, `[Especialidade]`, `[Cargo]`, `[Empresa]`, `[ano]`, `[AA]`, `[Cidade]`, `[stack]`, números da seção Sobre, projetos (nome, cliente, ano, plataforma, mockups), experiências, depoimentos, e-mails e redes.

- **Tecnologias exibidas no site** (selos do hero, pílulas e "Construído com"): [DEFINIR]. Liste em `src/data/stack.ts` só as tecnologias que você domina de verdade.
