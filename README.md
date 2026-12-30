# Survival Amazonas — Website

Site institucional e de conversão da **Survival Amazonas** (Novo Airão · Amazonas · Brasil), em **alemão** (raiz) e **inglês** (`en/`), feito como site estático puro: HTML5 semântico, CSS moderno e JavaScript vanilla, **sem frameworks, bibliotecas, cookies, rastreadores ou requisições externas**.

O foco é transmitir a expedição real e a preservação real no Rio Negro e levar o visitante a uma conversa no WhatsApp — com textos originais em alemão preservados, informações de viagem completas e uma apresentação editorial/cinematográfica.

---

## 1. Como visualizar

### Abrir direto

Dê dois cliques em `index.html` (ou arraste o arquivo para o navegador). O site funciona por `file://`: CSS, JavaScript, imagens, fontes e navegação entre páginas e idiomas carregam normalmente.

> Observação: navegadores baseados em Chromium (Chrome/Edge) podem registrar avisos de CORS no console para os dois `<link rel="preload">` de fontes quando a página é aberta por `file://`. As fontes continuam sendo carregadas pelo CSS (`@font-face`), sem prejuízo visual ou funcional. Em hospedagem HTTP/HTTPS esses avisos não existem.

### Servidor local (recomendado para testar como em produção)

Na pasta `site/`:

```bash
# Python 3
python -m http.server 8000

# ou, se preferir Node.js
npx serve .
```

Depois abra `http://localhost:8000/`. Para testar a versão em inglês: `http://localhost:8000/en/`.

### Publicação

Envie **todo o conteúdo desta pasta** para a raiz pública do domínio `https://survivalamazonas.de/` (ex.: `public_html/`, `www/` ou bucket/CDN), mantendo a pasta `en/`, a pasta `assets/` e o arquivo `.nojekyll` exatamente como estão. Não é necessário build, banco de dados, PHP ou Node no servidor. O `.nojekyll` é especialmente importante no **GitHub Pages**: sem ele, o Jekyll tenta processar o site e pode transformar `CREDITS.md`/`README.md` em `.html`, quebrando o link “Bildnachweise” do rodapé.

---

## 2. Estrutura de arquivos

```text
site/
├── index.html                  # Home (DE)
├── touren.html                 # Touren (DE)
├── projekte.html               # Projekte (DE)
├── reiseinformationen.html     # Landes- und Reiseinformationen (DE)
├── ueber-uns.html              # Über uns (DE)
├── kontakt.html                # Kontakt (DE)
├── impressum.html              # Impressum (DE)
├── datenschutzerklaerung.html  # Datenschutzerklärung (DE)
├── 404.html                    # Página 404 (DE, noindex)
├── en/
│   ├── index.html              # Home (EN)
│   ├── tours.html              # Tours (EN)
│   ├── projects.html           # Projects (EN)
│   ├── travel-information.html # Travel Information (EN)
│   ├── about.html              # About us (EN)
│   ├── contact.html            # Contact (EN)
│   ├── imprint.html            # Imprint (EN)
│   ├── privacy.html            # Privacy Policy (EN)
│   └── 404.html                # Page not found (EN, noindex)
├── assets/
│   ├── css/styles.css          # CSS único, minificado (gerado a partir de 3 partes)
│   ├── js/main.js              # JavaScript único (defer)
│   ├── fonts/                  # 3 WOFF2 + licenças OFL
│   │   ├── fraunces-normal.woff2
│   │   ├── fraunces-italic.woff2
│   │   ├── manrope-normal.woff2
│   │   ├── OFL-Fraunces.txt
│   │   └── OFL-Manrope.txt
│   ├── img/                    # 177 variantes WebP (62 motivos, 480/800/1200/1600 px)
│   └── og/                     # 14 imagens Open Graph 1200 × 630 (JPEG)
├── favicon.svg
├── .nojekyll                   # desativa o Jekyll no GitHub Pages (mantém CREDITS.md/README.md como arquivos estáticos)
├── robots.txt
├── sitemap.xml                 # 18 URLs (sem as páginas 404)
├── CREDITS.md                  # Bildnachweise / Image credits (créditos completos)
└── README.md                   # Este arquivo
```

Todos os links internos são relativos, então o pacote funciona tanto na raiz do domínio quanto aberto localmente.

---

## 3. Páginas e conteúdo

### Mapa DE ↔ EN

| Alemão (raiz) | Inglês (`en/`) | Conteúdo principal |
|---|---|---|
| `index.html` | `en/index.html` | Hero cinematográfico (88svh), 4 portais em grade 2×2 (coluna 2 deslocada), faixa „Unsere Ziele“, prévia „Unsere Touren“, bloco „Über uns“ e CTA final com `barco-pescador` |
| `touren.html` | `en/tours.html` | Nav interna sticky, Tour 1 (`#tour-1`), Tour 2 (`#tour-2`), Tour 3 (`#tour-3`), galerias `tour-1-1..3`, `tour-2-1..3`, `tour-3-1..4`, expedições individuais e informações de chegada/transferência |
| `projekte.html` | `en/projects.html` | `#ziele`, `#recycling`, `#aufforstung`, `#kulturzentrum`, `#freiwilligenarbeit`, barras de progresso (5 % → 10–15 %, meta 90 %), imagem `hammocks-brazil` |
| `reiseinformationen.html` | `en/travel-information.html` | 7 tópicos: Informationen, Land & Leute, Essen & Trinken, Flora & Fauna, Klima, Reisetipps, Karten — âncoras iguais nos dois idiomas (`#informationen`, `#land-leute`, `#essen-trinken`, `#flora-fauna`, `#klima`, `#reisetipps`, `#karten`) |
| `ueber-uns.html` | `en/about.html` | 4 capítulos da história, bloco „WIR“ escuro, imagens `ueberuns-1..10`, pull quotes |
| `kontakt.html` | `en/contact.html` | Hero com `nascer-do-sol`, dados de contato, compositor de mensagem para WhatsApp (sem backend), copiar e-mail, mapa local OSM (`novoairao-osm`), `<noscript>` |
| `impressum.html` | `en/imprint.html` | Impressum / Imprint |
| `datenschutzerklaerung.html` | `en/privacy.html` | Datenschutzerklärung / Privacy Policy |
| `404.html` | `en/404.html` | Página de erro com links úteis, `noindex, follow`, sem canonical/hreflang |

### Textos originais alemães

Os textos alemães das páginas originais foram recuperados do site antigo (via arquivos do Wayback Machine) e preservados. Foram corrigidos apenas erros evidentes de digitação, ortografia e concordância — sem acrescentar preços, durações, tamanhos de grupo, avaliações, prêmios, dados legais ou contatos que não existissem no material original.

Exemplos de correções pontuais: „Abendteuer“ → „Abenteuer“, „gestalltet“ → „gestaltet“, „konventienellen“ → „konventionellen“, „Siedlingen“ → „Siedlungen“, „einen angemessen Platz“ → „einen angemessenen Platz“. Números e informações de viagem foram mantidos como no original.

As páginas em inglês são uma tradução completa e revisada em **inglês britânico** (ex.: *centre*, *enquiry*, *programme*), com a mesma estrutura e os mesmos âncoras. Os textos dos 7 tópicos de Landes- und Reiseinformationen têm entre 193 e 343 palavras (DE) e 196 e 343 palavras (EN), sempre com um `H3` por tópico, listas, 2–3 imagens reais com legenda/`alt` e CTA de WhatsApp.

### Conteúdo de viagem

Os 7 tópicos foram pesquisados e redigidos de forma própria para o site, com informações factuais sobre Novo Airão, o Arquipélago de Anavilhanas, o Rio Negro, clima, época de cheia/seca, alimentação, fauna, flora, dicas de viagem e mapas. As imagens correspondentes têm legenda e crédito quando exigido pela licença.

---

## 4. Identidade visual e design

- **Direção de arte:** editorial/cinematográfica, inspirada em revista de expedição — fotografia grande, tipografia com contraste, respiros amplos, textura de papel areia, verde floresta profundo e acentos âmbar.
- **Cores (variáveis CSS exatas):**
  - `--ink: #0F1F1A`
  - `--forest: #123B32`
  - `--forest-deep: #09231D`
  - `--river: #1D5A55`
  - `--sand: #F4EFE5`
  - `--paper: #FBF8F2`
  - `--line: rgba(15, 31, 26, .14)`
  - `--amber: #E07A2F`
  - `--amber-deep: #A94F10`
  - `--whatsapp: #0E7A40`
- **Tipografia:** Fraunces (display, pesos 500/600 + itálico) e Manrope (texto, 400/500/700), ambas variáveis e reduzidas a subset latin + latin-ext, em WOFF2 local:
  - `fraunces-normal.woff2` — 35,8 KB
  - `fraunces-italic.woff2` — 44,7 KB
  - `manrope-normal.woff2` — 23,5 KB
  - Apenas as duas fontes normais recebem `<link rel="preload">`; o itálico é carregado sob demanda.
- **Layout:** container de `1320px`, gutters `clamp(20px, 5vw, 64px)`, seções `clamp(72px, 10vw, 140px)`, alternância entre areia, papel e blocos escuros, imagens com cantos arredondados de 18–24px, mobile-first.
- **Sem:** gradientes roxos/azuis, glassmorphism exagerado, blobs, sombras pesadas, sliders automáticos ou bibliotecas de animação.
- **Marca:** wordmark **SURVIVAL AMAZONAS** com emblema âmbar (sol + ondas), descritor `Novo Airão · Amazonas · Brasil`, ícones SVG inline próprios, bandeiras SVG inline (DE/EN) e ícone oficial do WhatsApp inline.

---

## 5. Funcionalidades e comportamento

Tudo é controlado por `assets/js/main.js` (`defer`), sem dependências. O conteúdo nunca depende de JavaScript: sem JS, headings, textos, imagens, links e CTAs continuam visíveis (o efeito de revelação só é ativado depois que o JS adiciona a classe `reveal-ready` ao `<html>`).

- **Header:** transparente sobre o hero e passa a `rgba(18, 59, 50, .86)` com `backdrop-filter: blur(12px)` após ~24px de rolagem; linha ativa animada; botão de menu vira „X“.
- **Menu mobile (drawer):** tela cheia, foco preso, fecha com `Esc`, clique fora/backdrop, link ou redimensionamento; bloqueia a rolagem do body enquanto aberto.
- **CTA de WhatsApp no header:** sempre visível sem rolar, no desktop e no mobile. Em ≥560px fica em uma linha; entre 360 e 559px a marca e o menu ficam na primeira linha e o CTA verde ocupa a largura toda na segunda; em ≤359px o CTA vira apenas ícone (42×42) para caber sem overflow.
- **Botões flutuantes:** WhatsApp verde com tooltip e pulso acima do seletor de idioma em pílula escura; botão „voltar ao topo“ no canto inferior esquerdo, aparecendo após ~600px de rolagem. Todo o conjunto flutuante está dentro de uma região rotulada (`role="region"`, “Schnellzugriff: WhatsApp und Sprache” / “Quick access: WhatsApp and language”).
- **Rolagem e navegação:** scrollspy nas páginas com nav interna (Touren, Projekte, Reiseinformationen), setas que deslizam 4–6px no hover, barras de progresso com `transform: scaleX()` (5 % → 10–15 %, meta 90 %).
- **Reveal on scroll:** `IntersectionObserver` com threshold 0,15 e transições de 500–700ms.
- **Hero:** zoom lento de `1.06` → `1.00` em 10–14s apenas no desktop (desligado em telas menores e com `prefers-reduced-motion`).
- **Lightbox:** `<dialog>` nativo com foco preso, contador, setas, navegação por teclado (←/→/Esc), swipe no toque, crédito da foto e foco devolvido ao fechar.
- **Seletor de idioma:** troca DE ↔ EN preservando o hash da página (ex.: `touren.html#tour-2` → `en/tours.html#tour-2`), grava `localStorage.lang` (quando disponível) sem redirecionamento forçado.
- **Formulário de contato (compositor):** não envia dados a nenhum servidor. Valida nome, e-mail, tema e mensagem no cliente, monta a mensagem fixa em alemão e abre o WhatsApp em nova aba com o texto codificado. Tem resumo de erros acessível, foco no primeiro campo inválido, estado pós-envio anunciado e fallback `<noscript>` com links diretos de e-mail/WhatsApp.
- **Copiar e-mail:** copia `info@survivalamazonas.de` com feedback visual e anúncio em região `aria-live` (fallback quando a Clipboard API não está disponível).
- **`prefers-reduced-motion`:** desativa zoom do hero, reveals, pulso, flutuações e transições; tudo fica visível imediatamente.
- **Impressão:** CSS de impressão oculta header, cluster flutuante, drawer, lightbox e afins.
- **View Transitions:** `@view-transition { navigation: auto; }` para navegação suave entre páginas em navegadores compatíveis (com degradação graciosa).

### WhatsApp

Todos os CTAs usam `https://wa.me/5592984234125?text=` com `encodeURIComponent`. Links externos abrem com `target="_blank" rel="noopener noreferrer"`.

Mensagens fixas (sempre em alemão, inclusive nas páginas em inglês; no formulário EN os rótulos são traduzidos, mas os `value` das opções permanecem em alemão):

| Contexto | Mensagem |
|---|---|
| Genérica | `Hallo Survival Amazonas! Ich interessiere mich für ein Abenteuer am Rio Negro und hätte gern mehr Informationen.` |
| Tour 1 | `Hallo Survival Amazonas! Ich interessiere mich für Tour 1 – Reinigung der Natur. Bitte sendet mir mehr Informationen.` |
| Tour 2 | `Hallo Survival Amazonas! Ich interessiere mich für Tour 2 – Dein eigener Baum im Dschungel. Bitte sendet mir mehr Informationen.` |
| Tour 3 | `Hallo Survival Amazonas! Ich interessiere mich für Tour 3 – Das Tor zum wahren Dschungel. Bitte sendet mir mehr Informationen.` |
| Expedição individual | `Hallo Survival Amazonas! Ich interessiere mich für eine individuelle Dschungelexpedition. Bitte sendet mir mehr Informationen.` |
| Projetos / voluntariado | `Hallo Survival Amazonas! Ich möchte bei euren Projekten in Novo Airão helfen / als Freiwillige:r teilnehmen. Bitte sendet mir mehr Informationen.` |
| Formulário | `Hallo Survival Amazonas! Mein Name ist {Name}. E-Mail: {E-Mail}. Thema: {Thema}. Nachricht: {Nachricht}` |

### Dados de contato usados no site

- Endereço: `Rua Oscar Francisco Almeida, S/N - Chicó, Novo Airão, Amazonas - Brasil`
- Telefone: `+55 92 98423 4125 (WhatsApp)` — link `tel:+5592984234125`
- E-mail: `info@survivalamazonas.de` — no Impressum também `michael.stojek(at)web.de`
- Facebook: `https://www.facebook.com/profile.php?id=100004183848189`
- Instagram: `https://www.instagram.com/survivalamazonas.de/`

---

## 6. Acessibilidade (WCAG 2.2 AA)

- HTML semântico com `header`, `nav`, `main`, `section`, `article`, `footer`, `address`, `dialog` e hierarquia de headings correta.
- Skip link “Zum Inhalt springen” / “Skip to content”, foco visível em todos os controles interativos, `:focus-visible` com contraste adequado em fundos claros e escuros.
- Todos os textos e componentes interativos foram verificados com **axe-core 4.14** (tags WCAG 2.0/2.1/2.2 A/AA + best-practice) em 18 páginas × 2 larguras (1280 e 390) e em 7 estados dinâmicos (drawer aberto, lightbox aberta, menu de idioma aberto, formulário com erros, formulário enviado, página no meio da rolagem com “voltar ao topo” visível): **0 violações**.
- Contrastes corrigidos, por exemplo, a legenda do pull quote no bloco escuro „WIR“ passou a usar `--amber-soft`, e o nome acessível dos links da marca agora inclui o texto visível (“Survival Amazonas Novo Airão · Amazonas · Brasil – zur Startseite”).
- `alt` descritivo em todas as imagens de conteúdo; imagens decorativas com `alt=""`; botões só de ícone com `aria-label`.
- Formulário com `<label>` explícito, `aria-required`, erros vinculados por `aria-describedby`, resumo em `role="alert"` e status em `role="status"`.
- `prefers-reduced-motion` respeitado; nenhum conteúdo pisca ou se move automaticamente de forma essencial.
- Sem dependência de JS para leitura; `<noscript>` explica o formulário e oferece contato direto.

---

## 7. SEO e dados estruturados

- Títulos e `meta description` únicos por página; `canonical` absoluto em `https://survivalamazonas.de/`; `hreflang` `de`, `en` e `x-default` recíprocos; `og:locale` / `og:locale:alternate`; Open Graph e Twitter Card com imagens locais 1200 × 630 em `assets/og/`.
- **JSON-LD `TravelAgency`** factual apenas nas duas páginas iniciais (`index.html` e `en/index.html`), com nome, endereço, telefone, e-mail, área atendida e perfis sociais — sem avaliações, preços ou prêmios inventados.
- `robots.txt` libera tudo e aponta o sitemap.
- `sitemap.xml` com as **18 URLs** de conteúdo (9 DE + 9 EN), `lastmod` 2026-12-30 e pares `xhtml:link` de idioma.
- Páginas 404 (`404.html`, `en/404.html`): `meta robots="noindex, follow"`, sem canonical e sem hreflang, conforme boas práticas.
- Favicon SVG com o emblema da marca.

---

## 8. Imagens, créditos e fontes

- **62 motivos** em `assets/img/`, gerando **177 variantes WebP** (480 / 800 / 1200 / 1600 px, sem upscale; só são geradas as larguras úteis para cada original). Todas as `<img>` de conteúdo usam `<picture>`/`srcset` e `sizes`, com `width` e `height` explícitos para evitar CLS; imagens fora da primeira dobra usam `loading="lazy"` e `decoding="async"`; o hero usa `fetchpriority="high"` e `loading="eager"`.
- **35 fotos próprias** da Survival Amazonas (arquivos originais do site antigo).
- **24 fotos de stock** do Wikimedia Commons, com autor, licença e URL de origem; **3 mapas** (`basin-map` de Kmusser, CC BY-SA 3.0; `amazonas-relief` de Allice Hunter, CC BY-SA 4.0; `novoairao-osm` © OpenStreetMap-Mitwirkende, ODbL).
- **14 imagens OG** JPEG 1200 × 630 em `assets/og/`.
- **Créditos completos:** `CREDITS.md` (em alemão, com resumo em inglês), linkado no rodapé de todas as páginas e no Impressum como “Bildnachweise” / “Image credits”. Os créditos exigidos por licença também aparecem junto às imagens e na lightbox.
- **Fontes:** Fraunces e Manrope sob SIL Open Font License 1.1; textos integrais das licenças em `assets/fonts/OFL-Fraunces.txt` e `assets/fonts/OFL-Manrope.txt`.

> As imagens próprias foram optimizadas para WebP; se quiser trocar alguma foto, gere as variantes nos mesmos nomes ou ajuste o HTML correspondente.

---

## 9. Performance e qualidade técnica

### Pesos (arquivos finais)

| Item | Resultado |
|---|---|
| CSS (`styles.css`) | 74.044 bytes brutos · **14,5 KB gzip** · **12,2 KB brotli** (limite: 50 KB) |
| JS (`main.js`) | 22.035 bytes brutos · **5,9 KB gzip** · **5,2 KB brotli** (limite: 60 KB) |
| Home completa (rolagem total, desktop 1280) | **731 KiB** (~0,71 MiB) incluindo HTML, CSS, JS, 3 fontes e 10 imagens |
| Home completa (rolagem total, mobile 390) | **467 KiB** (~0,46 MiB) |
| Hero da Home (desktop 1280) | `anavilhanas-aerial-2-1600.webp` — 76 KiB |
| Hero da Home (mobile 390) | `anavilhanas-aerial-2-480.webp` — 13,4 KiB |
| Requisições externas | **0** (todo o conteúdo é local; links externos só são abertos por clique) |

### Lighthouse 13.9 (Edge headless, servidor local)

**Mobile (configuração padrão, 4G lento simulado):**

| Página | Performance | Acessibilidade | Best Practices | SEO |
|---|---:|---:|---:|---:|
| `index.html` | 99 | 100 | 100 | 100 |
| `en/index.html` | 99 | 100 | 100 | 100 |
| `touren.html` | 99 | 100 | 100 | 100 |
| `en/tours.html` | 99 | 100 | 100 | 100 |
| `projekte.html` | 97 | 100 | 100 | 100 |
| `en/projects.html` | 96 | 100 | 100 | 100 |
| `reiseinformationen.html` | 94 | 100 | 100 | 100 |
| `en/travel-information.html` | 93 | 100 | 100 | 100 |
| `ueber-uns.html` | 97 | 100 | 100 | 100 |
| `en/about.html` | 97 | 100 | 100 | 100 |
| `kontakt.html` | 99 | 100 | 100 | 100 |
| `en/contact.html` | 99 | 100 | 100 | 100 |
| `impressum.html` | 100 | 100 | 100 | 100 |
| `en/imprint.html` | 100 | 100 | 100 | 100 |
| `datenschutzerklaerung.html` | 100 | 100 | 100 | 100 |
| `en/privacy.html` | 100 | 100 | 100 | 100 |
| `404.html` | 100 | 100 | 100 | 63* |
| `en/404.html` | 100 | 100 | 100 | 63* |

\* A pontuação de SEO das páginas 404 é menor **de propósito**: o Lighthouse penaliza `noindex` na auditoria “Page is blocked from indexing”, e as páginas 404 precisam ter `noindex, follow` por boas práticas. As demais categorias ficam em 100 e as 16 páginas de conteúdo ficam todas ≥ 90 em SEO (100 em todas).

- **Desktop:** as 16 páginas de conteúdo foram medidas com `--preset=desktop` e obtiveram **100 / 100 / 100 / 100** em todas as categorias.
- **Métricas mobile:** LCP entre 1,20 s e 2,78 s (pior caso: `en/travel-information.html`), CLS **0,000** em todas as páginas, TBT máximo 130 ms, FCP entre 1,20 s e 1,80 s.
- **Métricas desktop:** LCP ≤ 0,80 s, CLS ≤ 0,009, TBT ≤ 15 ms.

### Outros testes executados

- **Validação estática:** 18 HTMLs, `robots.txt` e `sitemap.xml`; títulos/descriptions únicos, JSON-LD, canonical/hreflang, opções de idioma, links internos e âncoras, imagens (`srcset`/dimensões/lazy/eager), URLs de WhatsApp permitidas, sitemap e robots — **0 erros**.
- **Conteúdo de viagem:** 7 tópicos × 2 idiomas com contagem de palavras, `H3`, listas, figuras e CTA — **OK** (DE 212/324/335/340/271/201/193; EN 237/343/341/338/305/222/196 palavras).
- **Matriz de responsividade:** 18 páginas × 11 larguras (320, 360, 375, 390, 430, 768, 1024, 1120, 1280, 1440, 1920) = **198 combinações, 0 overflow horizontal**, CTA do header visível e sem sobreposição em todas.
- **Smoke test:** 18 páginas × 2 viewports (1280 e 390) — **0 erros de console, 0 requisições externas, 0 imagens quebradas**, CTA visível no header sem rolagem.
- **Interações:** **57/57 verificações aprovadas** — header com blur/scroll, zoom do hero, linha ativa, reveal, voltar ao topo, tooltip e posição do cluster, menu de idioma por teclado e clique fora, troca DE→EN preservando `#tour-2` e `localStorage.lang` sem redirecionamento forçado, link de idioma do rodapé, drawer mobile com foco preso/Esc/backdrop/link, scrollspy, lightbox (`<dialog>`, contador, setas, swipe, Esc, foco devolvido), barras de progresso (`scaleX` 0,05 / 0,125 / 0,90), compositor DE/EN (validação, resumo, `value` em alemão, popup `wa.me` com mensagem exata), copiar e-mail, modo sem JS e `prefers-reduced-motion`.
- **Abertura direta (`file://`):** `index.html`, navegação para `touren.html`, lightbox, troca de idioma preservando hash (`en/tours.html#tour-2`), link direto `reiseinformationen.html#klima` com compensação do header, imagens lazy e fontes carregadas; nenhuma requisição externa.
- **Peso e rede:** Home completa abaixo de 1,5 MB; hero abaixo de 250–300 KB; 0 requisições externas.

---

## 10. Itens para revisão humana antes de publicar

1. **Datenschutzerklärung / Privacy Policy:** o texto foi redigido de forma cuidadosa para o site estático (sem cookies, sem analytics, sem formulário com backend), mas **não substitui parecer jurídico**. Antes de publicar:
   - Adaptar a seção de **logs do servidor / hoster** ao provedor real (nome, endereço, localização, prazos de retenção) ou confirmar que o hoster não armazena logs além do necessário.
   - Revisar a base legal, prazos e menções a WhatsApp/Meta, links e endereço de contato.
   - Revisar o **Impressum** (dados de Michael Stojek, endereço em Oldenburg, responsável editorial) e confirmar que continua atual.
2. **Traduções para inglês:** foram feitas com cuidado em inglês britânico; vale uma leitura final de quem domina o idioma, especialmente de nomes de lugares, títulos de tours e dos 7 tópicos de viagem.
3. **Textos originais alemães:** conferir se as correções pontuais de ortografia/gramática estão de acordo com o tom desejado e se nenhum detalhe factual foi alterado inadvertidamente.
4. **Créditos e licenças:** revisar `CREDITS.md` e confirmar autoria das 35 fotos próprias. Fotos CC BY / CC BY-SA exigem atribuição (já embutida nas legendas/lightbox e no `CREDITS.md`); se alguma imagem for substituída, atualizar créditos e licença. O `CREDITS.md` é um arquivo Markdown — em muitos servidores estáticos ele aparece como texto simples; se quiser uma página HTML bonita, converter depois mantendo o link.
5. **WhatsApp:** testar o número `+55 92 98423 4125` e as mensagens pré-preenchidas em aparelho real (Android/iPhone/desktop), incluindo o formulário. O número e as mensagens estão centralizados no HTML/JS gerado — se mudarem, é preciso atualizar os links `wa.me` em todas as páginas.
6. **Links externos:** Facebook, Instagram, mapa do Google Maps e links para `CREDITS.md` — verificar se continuam válidos.
7. **Domínio e SEO:** confirmar que o site será publicado exatamente em `https://survivalamazonas.de/` (canonical, hreflang, sitemap e JSON-LD usam essa base). Se o domínio for outro, é necessário reescrever essas URLs. Atualizar `lastmod` do `sitemap.xml` e o ano do copyright se necessário.
8. **404 no servidor:** configurar o servidor/hoster para servir `404.html` (e `en/404.html` para rotas em inglês, se aplicável) com status HTTP 404 real. As páginas 404 não devem ser bloqueadas por `robots.txt` para que o `noindex` seja lido.
9. **Hospedagem:** ativar HTTPS, compressão Brotli/gzip, cache longo para `assets/` (com hash ou versionamento se os arquivos mudarem), `Content-Type: image/webp` e cache adequado para HTML. O site não requer PHP, Node ou banco de dados.
10. **Conteúdo do formulário:** o formulário **não envia e-mail nem grava dados**; ele apenas abre o WhatsApp com a mensagem. Se quiser um formulário com backend/e-mail, será preciso contratar serviço, criar política de privacidade específica e revisar o `<noscript>`.
11. **Preços, durações e disponibilidade:** não foram inventados. As informações de transferência e hospedagem em `touren.html` / `en/tours.html` vieram do material original e podem precisar de atualização (câmbio, valores, horários).

---

## 11. Checklist rápida de publicação

- [ ] Revisão jurídica de `impressum.html` / `datenschutzerklaerung.html` e versões EN.
- [ ] Revisão final dos textos em inglês e das correções em alemão.
- [ ] Conferir `CREDITS.md` e créditos nas imagens.
- [ ] Confirmar número de WhatsApp, e-mail, endereço e redes sociais.
- [ ] Confirmar domínio `https://survivalamazonas.de/` em canonical, hreflang, sitemap e JSON-LD.
- [ ] Enviar todo o conteúdo de `site/` para a raiz pública, incluindo `en/`, `assets/` e `.nojekyll` (em repositórios Git, conferir que o `.nojekyll` foi commitado).
- [ ] Configurar HTTPS, compressão, cache e página 404 real no hoster.
- [ ] Testar `https://survivalamazonas.de/` em celular e desktop: menu, troca de idioma, galerias, formulário e links de WhatsApp.
- [ ] Rodar Lighthouse/PageSpeed em produção e reenviar o `sitemap.xml` ao Google Search Console.
- [ ] Atualizar `lastmod` do `sitemap.xml` e o ano do copyright quando houver mudanças.

---

## 12. Observações técnicas e limitações conhecidas

- O site é 100% estático e não precisa de gerador. Os HTMLs, CSS, JS, imagens, `sitemap.xml` e `robots.txt` já estão prontos nesta pasta. Os scripts de geração/validação e os testes automatizados ficaram no workspace de desenvolvimento (`_work/`), **não** fazendo parte do pacote publicado.
- O CSS final é um único arquivo minificado; para manutenção, edite com cuidado (ou mantenha as fontes de estilo do workspace).
- `main.js` não usa módulos ES para continuar funcionando também via `file://`; tudo está em um único arquivo com `defer`.
- Em `file://`, os `<link rel="preload">` de fontes podem gerar avisos de CORS no console do Chromium/Edge (as fontes carregam normalmente pelo CSS). Em HTTP/HTTPS não há esse comportamento.
- A página 404 tem SEO 63 no Lighthouse por causa do `noindex` exigido; as demais categorias ficam em 100. Isso é esperado e não indica problema de indexação das páginas de conteúdo.
- O `<dialog>` da lightbox e o `@view-transition` têm degradação graciosa em navegadores antigos; o restante usa recursos amplamente suportados (CSS Grid, `clamp()`, `aspect-ratio`, variáveis CSS, `IntersectionObserver`).
- O CSS de impressão oculta elementos flutuantes e de navegação; para PDFs institucionais, testar a impressão da página desejada.

---

## 13. Suporte e créditos

- **Conteúdo e fotos próprias:** Survival Amazonas / Michael Stojek.
- **Fotos de stock e mapas:** Wikimedia Commons e OpenStreetMap — lista completa em `CREDITS.md`.
- **Fontes:** Fraunces (Undercase Type) e Manrope (Mikhail Sharanda), SIL Open Font License 1.1.
- **Ícones e marca:** SVGs inline próprios; ícone oficial do WhatsApp.

Copyright © 2026 Survival Amazonas
