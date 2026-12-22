# Sixx Co. — site portfólio

Landing page / mostruário da **Sixx Co.** (estúdio de sites, motion e design), feita em **React 19 + TypeScript 7 + Vite 8 + Tailwind CSS 4** com React Router 8 (SPA). Estrutura e estilo seguem o site Atlantis (`Downloads/atlatis_site`). Conteúdo e conversa em **português do Brasil**.

## Convenções de código

- **Nomes em inglês**: arquivos, pastas, variáveis, funções, tipos, campos e assets. Só texto visível, rotas (`/portfolio`) e âncoras (`#contato`) em português.
- **Sem comentários** no código; explicações vão aqui.
- `views` importa de `app`; `app` nunca importa de `views` (exceção: `app/router.tsx`).

## Comandos

- `npm run dev` — http://localhost:5173
- `npm run build` — checagem de tipos + build em `dist/`
- `npm run lint` — oxlint
- `npm test` — testes com `node --test` em `tests/`

## Estrutura

```
public/assets/img           logos convertidos (logo, logo-centered, mark, mark-dark, favicon)
src/
  styles/index.css          tokens @theme + @font-face Tungsten + utilitários (page, eyebrow, heading, heading-*, process-track/playhead) + reveal, stage, reveal-word, faq
  app/
    router.tsx              /, /portfolio/:category?, *
    config/site.ts          email e links (WhatsApp, Instagram, Behance)
    content/projects.ts     >>> PROJETOS DO PORTFÓLIO (editar aqui) <<<
    types/project.ts        Project, ProjectCategory
    services/projects.ts    CATEGORIES, filterByCategory, featuredProjects, isCategory
    hooks/                  use-in-view, use-page-meta, use-scrolled
    lib/cn.ts               clsx + tailwind-merge
  views/
    layouts/root-layout.tsx Header, <Outlet/>, ContactSection (#contato), Footer
    pages/                  home, portfolio, not-found
    components/ ui/ layout/ home/ portfolio/ contact/
```

## Portfólio

- Rotas: `/projeto/:id` (estudo de caso), `/portfolio` (todos), `/portfolio/sites`, `/portfolio/motion`, `/portfolio/design`. Categoria inválida redireciona para `/portfolio`.
- `Project`: `{ id, title, client, category: 'sites'|'motion'|'design', year, summary, tags?, cover?, coverHiRes?, video?, url?, liveUrl?, features?: { title, text }[], palette?, graphics?: { summary, cover, palette? }, featured? }`
- `cover`: imagem em `public/assets/img/projects/` (WebP, ~1600px). `video`: MP4 em `public/assets/video/` (toca no hover; `cover` vira poster). Sem mídia, o card mostra um bloco grafite com o nome do cliente.
- `featured: true` aparece em "Destaques" na home.
- `palette`: cores reais da marca (hex). Aparecem na fita que sobe no hover do card de design e no modal.
- Projeto com `cover` e sem `url` (`hasCaseStudy`) tem página de estudo de caso em `/projeto/:id` (`pages/project.tsx`): voltar, título, resumo, ficha (cliente/ano/categoria/entregas), moodboard grande, paleta e "Próximo projeto" em ciclo (`nextCaseStudy`, testado em `tests/projects.test.ts`). Id inválido volta para `/portfolio`. Se `client === title`, a linha de apoio mostra `tags[0]`.
- Qualquer outra navegação por clique (`PUSH`, sem `#hash`, fora de `/projeto/`) zera o Lenis no topo na hora e o pausa por 500ms (`INERTIA_GUARD_MS` em `use-smooth-scroll.ts`); sem isso o Lenis continuava indo para a posição da página anterior e o "Ver todos" abria o Portfólio no fim.
- Navegação entre projetos "acompanha": links de projeto usam `preventScrollReset` e `ProjectPage` chama `scrollToTop()` (Lenis, 1.2s ease-in-out, `lock`+`force` para a inércia da rolagem do mouse/touchpad não cancelar a subida no primeiro clique) só em navegação `PUSH`; voltar/avançar continua restaurando a posição via `ScrollRestoration`.
- O card inteiro é um link (`<a>`/`<Link>` absoluto `inset-0 z-10` filho do `<article>`). Não usar `after:inset-0` dentro do título: o `heading` tem `will-change: transform`, que vira o limite do pseudo-elemento e deixa só o texto clicável.
- Originais dos moodboards ficam em `../Portifolio_sixx/` (PNG 1200×900) e são convertidos para WebP em `public/assets/img/projects/`.
- Projetos de **site**: `cover` é o print da página inteira em 1320px de largura e `coverHiRes` o mesmo em 2640px (capturar com densidade 2x; usados via `srcSet`, a tela 2x baixa o HiRes). Abaixo de 1320px a moldura estica a imagem e o texto serrilha. No card, o hover rola o print (`object-position` top→bottom, 4,5s); na página, o print fica numa moldura de navegador rolável (`data-lenis-prevent`), com `features` em grade e botão "Visitar site" (`liveUrl`, nova aba).
- Projeto de **motion** com `video` (MP4 H.264 em `public/assets/video/`, `faststart`): no card toca no hover do `<article>` (o link cobre a mídia, então os listeners ficam no card) com barra de progresso real; na página toca em loop (`autoPlay` desligado e `controls` ligados com movimento reduzido). `sixx-logo-3d` é o loop de 12s gravado do `../motion-logo/sixx3d-prata.html` (MediaRecorder no canvas → ffmpeg-static), capa = quadro mais frontal.
- Atlantis Roleplay fica só em **Sites** (`atlantis-site`, print de rpatlantis.com.br capturado com movimento reduzido). O material gráfico dele não é projeto de design separado (removido da aba Design a pedido): é o campo `graphics: { summary, cover, palette }`, mostrado como subseção "Material gráfico" (`#material-grafico`) na página do site, com botão ao lado do "Visitar site". Moodboard `atlantis-identidade.webp` montado com sharp a partir de `Downloads/atlatis_site/public/assets/img`; o pôster "VIP Woody & Buzz" ficou de fora por usar personagens Disney/Pixar).

## Identidade visual (direção: estúdio editorial, limpo)

Propositalmente **diferente do Atlantis**: nada de caixa-alta condensada, retícula, grão, palavras vazadas, faixa inclinada ou botões cortados.

- Cores (`coresSixx.txt`): `ink #1c1c1c`, `yellow #f4f854`, `white`. Apoio: `night` (fundo), `graphite` (blocos), `mist` (seções claras), `stone`/`ash` (texto secundário em fundo claro/escuro), `line`/`line-dark`.
- Amarelo é **acento** (CTA, destaque, bloco do símbolo, painel de contato), nunca fundo dominante. Seções alternam escuro / claro.
- Fontes: títulos **Tungsten Semibold** (arquivo da marca, `public/assets/fonts/tungsten-semibold.ttf`, caixa-alta via `heading` + `heading-xl/lg/md`; `font-synthesis: none` evita negrito falso; `will-change: transform` força antialiasing em escala de cinza, porque no Chrome/Windows o antialiasing subpixel deixa contorno escuro serrilhado na Tungsten em tamanhos grandes), corpo **Geist**, metadados **Geist Mono** (`eyebrow`). Confirmar licença web da Tungsten antes de publicar.
- Interações inspiradas no postito.com.br, cada uma ligada ao nicho:
  - Hero: palavra em bloco amarelo inclinado alternando Sites/Design/Motion (`rotating-word`); **construtor de prévia** (`hero-stage` + `home/builder/`): site de exemplo em perspectiva (`browser-mock`) controlado por dois painéis, um de cada lado (grade `300px | site | 320px` no `lg:`, sobrepondo a borda do navegador e girando no scroll via `stage-satellite-*`; no mobile empilham abaixo).
    - `design-panel`: nome da marca (vira título e URL), paletas prontas, cor de Fundo/Destaque/Texto via seletor nativo, hex ou sliders R/G/B, e selo de contraste WCAG (≥ 4,5:1).
    - `motion-panel`: timeline (toca em loop, pausa fora da tela; arrastar/teclado pausa e posiciona) + sliders de tamanho do logo, tamanho do título, arredondamento e velocidade + Restaurar.
    - Trilhas Logo (6→46%), Título (28→52% título, 52→78% botão) e Cards (60→100%, os 3 blocos sobem em sequência) viram `--logo/--title/--cta` e `clamp()` por card em CSS a partir de `--t`. Sem brilho no fundo do site de teste (pedido do cliente). A seção do hero não tem `overflow-x-clip` para não cortar os cards inclinados; o `body` já evita rolagem horizontal. O logo é o isotipo como `mask`, pintado com a cor de destaque.
    - Estado só em memória (`BuilderConfig` em `builder/config.ts`); cores em `app/lib/color.ts` (testado em `tests/color.test.ts`); loop em `app/hooks/use-timeline.ts`.
  - Manifesto (01 Propósito, referência `../Ideia_para_parte01.png`): título gigante em Tungsten amarela com brilho que **desfoca** no scroll (foco de câmera, blur em `em`), enquanto o manuscrito branco (**Rock Salt**, `font-hand`) se **escreve** por cima (`clip-path`) e os rabiscos SVG se desenham (`pathLength=1` + `stroke-dashoffset`). Progresso medido no bloco do título (`start .7, end 0`): entra nítido e termina escrito perto do centro da tela.
  - Serviços: abas com avanço automático (pausa no hover/foco, para ao clicar) e demos reais: responsivo com container queries, troca de paleta, curvas de easing.
  - Processo: seção fixada (`320vh`) com scroll horizontal + playhead de timeline (só `md:` e `motion-safe:`). O trilho tem folga lateral de meia tela (`px-[calc(50vw-…)]`) para cada card passar pelo centro; `useCenterFocus` escreve `--focus` (0→1) por card conforme a distância ao centro da tela e `process-card` aplica zoom/opacidade e borda amarela (única camada de destaque, sem sombras) no card em foco; fundo do card é `bg-white/[.035]` + `border-white/8` e blur de até 5px nos fora de foco (mesma linguagem da 01). Cada etapa tem um grafite manuscrito (`note` em `STEPS`, Rock Salt + sublinhado amarelo + "+") que se escreve/desenha quando o card chega ao centro (`--focus` > .55).
  - FAQ: `<details name="faq">` exclusivo, abertura animada.
  - Cards do portfólio com hover por categoria (site rola no navegador, motion toca timeline, design revela paleta).
  - Contato ("Bora criar junto?"): painel amarelo em 2 colunas (texto + botões com hover de "lift" | bloco `#141414` com a **logo 3D**). A logo 3D é o motion do cliente na versão **prata** (`../motion-logo/sixx3d-prata.html`, baseada na referência `sixx_3d.png`; as versões metal `index.html`, vidro `vidro.html` e aço com troca de cor `sixx3d.html` foram substituídas a pedido) portado para `app/lib/logo-scene.ts` (three.js **0.160**: contorno do PNG → uma `ExtrudeGeometry` grossa com borda arredondada por peça, afastadas 8% e inclinadas; `MeshStandardMaterial` metálico com textura de arranhões gerada em canvas como `roughnessMap`/`bumpMap`; softboxes atrás da câmera e nas laterais; giro de 4s com cada peça flutuando em fase própria, cor prata fixa `#e8e8e8` sobre fundo preto `#000`, sem troca de cor). `contact/logo-motion.tsx` só importa o three (chunk separado ~127KB gzip) quando o bloco chega a 400px da tela, renderiza só enquanto visível, mostra o isotipo estático antes/sem WebGL e fica parado com `prefers-reduced-motion`. O botão "Gravar loop" do original não foi portado (é ferramenta de exportação).
- Scroll suave com **Lenis** (`use-smooth-scroll`); `useScrollProgress` escreve `--p` (0→1) no elemento, sem re-render. Tudo respeita `prefers-reduced-motion` (Lenis desliga, sem pin, sem avanço automático).
- Números de seção em pílula amarela arredondada (`NumberBadge`), número centralizado com `text-box: trim-both cap alphabetic`.
- Cantos suaves como os hexágonos do logo: `rounded-(--radius-tile)` 28px para blocos, `--radius-media` 20px para mídias, botões em pílula.
- Botão com badge de seta que gira no hover (`ArrowBadge`), header em pílula flutuante.
- Breakpoints padrão do Tailwind, mobile-first (`sm: md: lg:`).
- O blur do header fica numa camada própria: `backdrop-filter` no pai prende o menu mobile `fixed` dentro dele.

## Aba Streamer (Stream Pack)

- Aba "Orçamentos" no `main-nav` (antes do "Contato") → `/orcamentos` (`pages/budgets.tsx`): título "Orçamentos com a Sixx", barra de botões em pílula igual à do portfólio ("Todos" ativo + um botão por tipo) e grade de cards no formato do `ProjectCard`. Tipos na lista `BUDGETS` da página; por enquanto só Streamer. Para um novo tipo, adicionar em `BUDGETS` e criar a rota `orcamentos/<tipo>`.
- Streamer em `/orcamentos/streamer` (`pages/streamer.tsx`, com "Voltar para orçamentos"); o antigo `/streamer` redireciona. Visual próprio, tirado de `../idv/BannerSixxDMs.jpg`. O banner do topo é essa imagem (`public/assets/img/streamer-banner.jpg`, `<img>` na largura da página, sem máscara), a pedido do cliente. Existe uma versão em **SVG** pronta mas **não usada** (`components/streamer/stream-banner.tsx`, viewBox 1360×480, formas inteiras) para quando quiserem motion: trocar o `<img>` por `<StreamBanner className="mb-10 block w-full" />`. Nela cada parte é um `<g data-part>` (`background`, `lines`, `rings`/`ring-back`/`ring-front`, `pieces`/`piece-top|left|right|bottom`, `mark`, `signature`). As peças usam a geometria real do isotipo (`ISOTIPO` em `app/lib/hex-path.ts`, traçada de `mark-dark.webp`, com `roundedPolygon`/`placePiece`, testados em `tests/hex-path.test.ts`); o metal é face em gradiente + 22 camadas deslocadas de espessura + filtro de escovado + sombra. A assinatura "Deivid Marinho" é texto em Rock Salt (aproximação; trocar por um SVG da assinatura real se houver). Tema **claro** `#f1f1f1` (mesmo fundo do banner, que se funde sem moldura), cards em gradiente prateado (`METAL`), texto `ink`, amarelo só como preenchimento (amarelo em texto some no claro) e barra do total em `ink`. O `Header` mostra a pílula escura desde o topo nessa rota (`lightPage`), senão o menu branco some no fundo claro. Monta o pacote visual da live a partir de `abaStreamerSixx/SIXX_Stream_Pack_Editor.html`.
- Tabela **real** de preços em `app/content/stream-pack.ts` (dados): `SERVICE_GROUPS` (4 categorias da tabela do cliente; cada item com `unit`, `spec` e `pack?: { size, price }`), `PLANS` (STARTER 350 / PRO 650 / FULL 990, preços promocionais, com `includes` = quantidades de cada item), `GIFTS` (brindes) e `TERMS` (condições). "Layouts adicionais" do FULL foram interpretados como overlay Just Chatting + overlay de redes sociais + background (confirmar com o cliente).
- Cálculo em `app/services/stream-pack.ts` (testado em `tests/stream-pack.test.ts`; import relativo `.ts` porque o `node --test` não resolve `@/` em imports de valor): `itemCost` aplica o pack sozinho a cada `size` unidades e cobra o resto avulso; `quote` escolhe o mais barato entre avulso e cada plano que a seleção cobre inteiro + as unidades extras (cobradas com `itemCost`). Planos sempre saem mais baratos que o avulso.
- Clicar num plano = preset (`presetFor`); clicar no plano em que a seleção já está baseada limpa tudo. Card de plano ativo = `quote(...).plan` (derivado, sem estado). Cada linha mostra "Incluso no plano" ou o valor extra; a barra mostra "Plano X + R$ Y em extras" e a economia em relação ao avulso. Todo item vai de 0 a `MAX_QTY` (10).
- Fechamento (layout do sócio, `SIX - FORMULARIO ORCAMENTO.zip`): a barra preta do total fica `sticky` só dentro do bloco planos + itens (não cobre o fechamento) e o botão "Fechar pedido" rola até o bloco amarelo "Manda pra gente" no fim da página (mesma linguagem do "Bora criar junto?"): formulário (nome, e-mail, nome do canal, @ do canal, plataforma em pílulas, WhatsApp/Discord opcional, `<details>` "Adiantar o briefing" opcional) | resumo preto "Seu pedido" com as linhas, brindes e total. Depois do envio o formulário vira "Pedido enviado" + "Montar outro pedido"; mexer na seleção depois de enviar abre um novo pedido.
- Envio em `app/services/stream-order.ts` (testado em `tests/stream-order.test.ts`): `orderPayload` monta o JSON do **Web3Forms** (cada chave vira um bloco do e-mail; sempre em português, com o idioma do site do cliente) e `sendOrder` faz o POST em `https://api.web3forms.com/submit` (timeout 20s). Chave pública `SITE.web3formsKey`; entrega em `SITE.email`, com o e-mail do cliente como resposta. Honeypot `botcheck` oculto. Plano grátis: 250 envios/mês. A CSP libera `https://api.web3forms.com` em `connect-src` nos 3 arquivos de cabeçalho.
- O `toLocaleString` de moeda insere NBSP, e o NBSP da Tungsten tem ~25em de largura: `brl` troca por espaço comum.

## Pendências

- Portfólio só com projetos reais (exemplos removidos)
- WhatsApp em `config/site.ts` ainda é placeholder (`wa.me/5500000000000`); email, Instagram e Behance já são reais
- Domínio e hospedagem (já há fallback SPA para Netlify/Cloudflare, Vercel e Apache)

## Segurança (cabeçalhos)

Mesmos 5 cabeçalhos em `vercel.json` (Vercel), `public/_headers` (Netlify/Cloudflare) e `public/.htaccess` (Apache, precisa de `mod_headers`): `Content-Security-Policy` (`script-src 'self'`; estilos inline liberados porque o React usa `style=`; fontes só do Google Fonts), `X-Frame-Options: DENY` + `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `Permissions-Policy` bloqueando câmera/microfone/localização/pagamento/USB. Sem HSTS (a pedido). Ao adicionar script, iframe, fonte ou mídia de outro domínio, atualizar a CSP nos 3 arquivos.
