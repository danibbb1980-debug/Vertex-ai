# QA — site da Lumivo Web

> Atualização de 01/12/2026 (oferta nova, correções e formulário em 4 etapas) no fim deste arquivo.

Ambiente: build de produção (`npm run build`), servido localmente com gzip. Capturas com Playwright/Chromium. Lighthouse 12 em modo mobile padrão (4G simulado, CPU 4×). Data: 25/11/2026.

## Passada 1: visual
Capturas da página inteira, rolando, em **390×844, 360×640, 768×1024 e 1440×900**.
- [x] `scrollWidth` igual à largura da viewport nos 4 tamanhos (sem scroll horizontal).
- [x] Nenhum texto cortado ou sobreposto (exceto o "LUMIVO" gigante, cortado de propósito).
- [x] Grão aplicado; gradientes sem faixas visíveis.
- [x] Nenhum conteúdo inventado, nenhum "lorem", nenhum nome, logo ou texto da referência.
- [x] Console sem erros, sem warnings, sem 404 (os 4 tamanhos e o fluxo do quiz).

## Passada 2: movimento e interação
- [x] Hero: linhas sobem por máscara, cartão e botão em sequência, só depois das fontes.
- [x] "LUMIVO" sobe com parallax e o feixe de luz o atravessa ao rolar.
- [x] Conceito e Sobre acendem palavra a palavra.
- [x] Pilha: o cartão anterior encolhe e escurece (mobile); grade 2×2 com hover (desktop).
- [x] Seletor: morph em 0,7 s, legenda muda, troca automática até o primeiro toque.
- [x] Serviços: divisória desenha; micro-ilustrações só rodam visíveis (IntersectionObserver + aba ativa).
- [x] Método: linha preenche, passos acendem, o check final desenha (confirmado com espera de 2,5 s).
- [x] Quiz (script `scripts/qa-quiz.cjs`): menu abre e fecha com Esc, foco volta ao hambúrguer; nome vazio treme e mostra erro inline; WhatsApp "3599" é recusado; Voltar preserva a área escolhida; resumo correto; Enviar abre o WhatsApp; Esc fecha, foco volta a "Quero ver meu rascunho", rolagem destravada.
  Mensagem gerada (versão de 25/11, substituída em 01/12). → `https://wa.me/5535984487206?text=…`
- [x] Movimento reduzido (emulado): título sem transform, texto inteiro sem divisão por palavra, marquee vira lista sem animação, pilha e CTA sem sticky, quiz abre sem o flash e com foco no campo.
- [x] Teclado: ordem de Tab lógica (pular para o conteúdo → logo → CTA → menu → hero → chips → CTA → contatos), foco visível em todos.

## Passada 3: técnica

### Lighthouse mobile (3 execuções, servidor com gzip)
| Execução | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT | FCP |
|---|---|---|---|---|---|---|---|---|
| 1 | 98 | 100 | 100 | 100 | 2,1 s | 0 | 70 ms | 1,7 s |
| 2 | 98 | 100 | 100 | 100 | 2,1 s | 0 | 70 ms | 1,7 s |
| 3 | 98 | 100 | 100 | 100 | 2,1 s | 0 | 40 ms | 1,7 s |

**LCP simulado está em 2,0 a 2,1 s, 0,1 s acima da meta de 2,0 s.** O elemento de LCP é o parágrafo do hero (não animado). O LCP já não depende do JS (CSS inline, entrada em CSS puro), e o que resta é a disputa de banda, no 4G simulado, entre o JS (117 KB gz) e as fontes. Na Cloudflare (brotli + CDN) deve ficar abaixo. **Medir de novo no domínio publicado.**

### Peso
```
dist/assets/index-*.js      358 KB │ gzip 116 KB   ← JS inicial (meta ≤ 150 KB: ok)
dist/assets/features-*.js    65 KB │ gzip  21 KB   ← recursos do motion, depois da 1ª pintura
dist/assets/lenis-*.js       19 KB │ gzip   5 KB   ← só desktop
dist/assets/Quiz-*.js         9 KB │ gzip   3 KB   ← só ao abrir o quiz
CSS: 9 KB gzip, inline no HTML. Fontes: 18 + 18 + 8 KB.
```

## Defeitos encontrados e corrigidos
1. **O feixe de luz sobre "LUMIVO" não aparecia.** O motion passava a opacidade ligada ao scroll para uma ScrollTimeline nativa, que ficava presa em 0,09. Correção: opacidade via variável CSS (`--b`). O mesmo defeito, mais sutil, afetava o escurecimento da pilha (`--s`) e o CTA (`--o`).
2. **Borda dura no fim do hero:** o feixe era cortado pela caixa da palavra e o gradiente do hero terminava seco. Correção: máscara de fade na base da palavra e degradê para o fundo no fim do hero.
3. **Campo do quiz remontava a cada erro** (`key={tremer}`): perdia foco e estado, e o script de QA quebrou com "element not attached". Correção: o tremor alterna entre duas variantes iguais, sem remontar.
4. **`aria-label` em `<p>`** (proibido pelo ARIA) no texto dividido por palavra. Correção: cópia do texto em `.sr-only` e spans visíveis com `aria-hidden`.
5. **Contraste:** palavras apagadas a 25% (2:1), número de passo inativo (3,8:1 a 12 px) e o **botão do CTA a 30% de opacidade** durante a animação (1,4:1). Correção: 40% mínimo nas palavras, `--texto-2` nos números, e só os parágrafos do CTA esmaecem (o botão fica sempre em 100%). Acessibilidade foi de 92 para 100.
6. **Cartão do CTA com um vão vazio no meio** no celular (título no topo, resto embaixo). Correção: conteúdo alinhado na base, com a luz ocupando o topo.
7. **Desktop sem a grade 2×2 do processo** (a pilha sticky esticava em 1280 px). Correção: grade com hover a partir de 1024 px.
8. **CSS bloqueando a renderização** e fontes completas. Correção: CSS inline no build e subconjunto português nas fontes (−4 KB cada).
9. **O build da Vertex na raiz** iria varrer `lumivo/` (tsconfig `**/*.tsx` e Tailwind). Correção: `lumivo` excluído no `tsconfig.json` e com `@source not` em `app/globals.css`.

## Não verificado aqui
- Teclado virtual real em iOS/Android (o código usa `100dvh`, `scrollIntoView({block:'center'})` no foco e rolagem interna). Testar num celular de verdade.
- Abertura real do WhatsApp: a rede do ambiente bloqueia wa.me. O link gerado foi conferido acima.
- Profile de 5 s de scroll no mobile emulado: não gravado. TBT de 40 a 70 ms no Lighthouse.


---

## Atualização de 01/12/2026

### Verificação
- Build sem erros nem avisos novos (`tsc` do site e do Worker).
- Busca por "197", "gratuit", "grátis", "sem custo", "sem mensalidade", "Poços de Caldas", "gmail", "pedrobbb":
  - "sem custo" e "gratuitos" só aparecem para os 30 dias de ajustes, como na oferta.
  - Poços de Caldas só aparece como sede (rodapé, privacidade, endereço no JSON-LD).
  - Nenhum "gmail" nem "pedrobbb" em lugar nenhum.
- 360, 390, 430 e 1440 px: sem rolagem horizontal. A tag do hero começa 44 px abaixo do topo fixo nos três tamanhos de celular.

### Formulário (390×844, emulação iPhone, Worker + D1 local): `scripts/qa-quiz.cjs`
Todos OK:
- Nome e negócio vazios: 2 erros inline.
- Enter no nome vai ao negócio; Enter no último campo = Continuar.
- Com a área visível reduzida a 420 px (teclado aberto), o Continuar fica visível.
- WhatsApp "3599", Instagram com espaço e Maps sem http: 3 erros.
- Nada vai ao servidor antes de passar da etapa do WhatsApp.
- "Outra área" abre o campo "Qual?" (vazio dá erro).
- O resumo mostra cidade, Maps e "Outra área (Pet shop)".
- Voltar preserva; Refazer volta ao início com os dados.
- O botão mostra "Abrindo o WhatsApp...", nenhuma aba nova é aberta, e sem troca de app aparece o agradecimento.
- Mensagem: `Olá, sou Maria Souza, do Clínica Bella (Campinas). Área: Outra área (Pet shop). Site atual: Não tenho. Meu Instagram: @clinicabella. Google Maps: https://maps.app.goo.gl/abc123. Quero ver o rascunho do meu site.`

### Endpoint /api/lead (wrangler dev + D1 local)
- Válido: 201.
- Atualização: 200, e o estágio não regride.
- WhatsApp, Maps ou Instagram inválidos: 400.
- Honeypot: 204, sem gravar.
- Corpo de 5 KB: 413.
- GET: 405.
- Origem de fora: 403.
- 6º lead novo do mesmo IP em 10 min: 429.

### Lighthouse mobile (3 execuções, gzip)
| Execução | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| 1 | 98 | 100 | 100 | 100 | 2,1 s | 0 | 90 ms |
| 2 | 98 | 100 | 100 | 100 | 2,0 s | 0 | 60 ms |
| 3 | 98 | 100 | 100 | 100 | 2,1 s | 0 | 90 ms |

Sem queda em relação à versão de 25/11. JS inicial: 117 KB gzip.

### Não verificado aqui
- Navegador interno do Instagram num iPhone real: o popup de salvar informações e o teclado de verdade.
- Abertura real do app do WhatsApp.
- Deploy e o endpoint em produção: este ambiente não consegue publicar (ver README, seção Deploy).


## Pixel da Meta (02/12/2026)
A rede deste ambiente não alcança a Meta. Nos testes, fbevents.js foi substituído por um simulado que transmite cada evento como GET em `facebook.com/tr`, para contar eventos e ler parâmetros (`scripts/qa-pixel.cjs`).

- **ID vazio:** 0 requisições à Meta, `fbq` inexistente, console limpo.
- **ID de teste `000000000000000`** (e de novo com o ID real `1857319625397839`):
  - `PageView` 1 vez.
  - `Contact` 1 vez por clique (rodape e cta), com o WhatsApp abrindo em nova aba.
  - Clique não repete o `PageView`.
  - `/api/lead` com erro 500: nenhum `Lead`. Com o servidor ok: 1 `Lead`, depois da resposta.
  - Parâmetros enviados: só `id`, `ev` e `cd[content_name]`. Nenhum nome, telefone, e-mail ou texto do formulário.
  - UTMs guardados na sessão, enviados ao `/api/lead`, gravados no D1, e fora da mensagem do WhatsApp.
- **390 px:** altura da página igual (12273 px), sem rolagem horizontal.
- **Busca por "pixel" e "fbq":** carga só em `src/analytics/pixel.ts`, chamada por `main.tsx`; o ID só em `src/config.ts`. Nenhum "000000000000000" no build.

**Lighthouse mobile com o ID real:** Performance 96–98, Acessibilidade 100, SEO 100, Boas práticas 96. Os 4 pontos de boas práticas vêm só do erro "Failed to load fbevents.js" (bloqueio de rede deste ambiente). Em produção o script carrega. LCP 2,1 s, CLS 0.

**Observação:** o site não tem botão flutuante nem barra fixa de WhatsApp, e no hero/topo o botão abre o formulário. Hoje os links do WhatsApp são o cartão final (cta), o rodapé e "Abrir no WhatsApp" na tela de agradecimento (formulario). O botão "Enviar pelo WhatsApp" do formulário conta como `Lead`, não como `Contact`.

### CliqueRascunho (02/12/2026)
Evento personalizado `fbq('trackCustom', 'CliqueRascunho', {content_name})`, disparado no clique em "Quero ver meu rascunho".
- Uma vez por clique no hero, no cartão final (cta), no menu e no topo (desktop, 1440 px), e o formulário abre.
- Num teste com 5 cliques no botão, saíram 5 eventos. Só os 4 eventos previstos (PageView, CliqueRascunho, Contact, Lead), todos com o ID real e sem dados pessoais.

## Página /projetos/ (03/12/2026): `scripts/qa-projetos.cjs`
Tudo OK em 390 px:
- Nenhum iframe nem pedido aos sites antes do toque.
- Contador com o total real (7).
- Navegação: seta, swipe e teclado (← →), com o anúncio "Projeto 2 de 7" e CLS 0 ao trocar.
- Enter em "Toque pra ver" abre a folha.
- "Abrindo o site" com a linha de progresso até o `load`.
- Atributos do iframe: `lazy`, `no-referrer`, `sandbox` e `title`.
- Rolagem do fundo travada.
- Ecomorada: o seletor INÍCIO | KIT GARNET troca o iframe e a barra.
- ESC e X fecham, removem o iframe e devolvem o foco.
- Diego Silva sem iframe, com "Abrir site" em nova aba.
- `VerProjeto` 1 vez por abertura (só id, ev, content_name). `PageView` 1 vez.

Também testado:
- 768 e 1440 px sem rolagem horizontal; no desktop a folha tem celular de 390 px com os dados ao lado.
- Movimento reduzido: sem rotação 3D e seta parada.

**Lighthouse mobile /projetos/:** Performance 95–96, Acessibilidade 100, SEO 100, CLS 0, TBT 0. Boas práticas 96 só pelo bloqueio de rede do fbevents.js neste ambiente. **Home:** 98 / 100 / 96 / 100, sem queda.

**Defeitos achados e corrigidos:**
1. O iframe entrava no DOM antes do `src` e o `load` do about:blank escondia o "Abrindo o site".
2. A captura do ponteiro no swipe desviava o `click` da carta para o contêiner, e o toque não abria a folha.
3. Endereço longo cortado na barra (agora com reticências).
4. No desktop de 900 px de altura, a carta passava da primeira tela (agora limitada pela altura da janela).

## Capturas reais na home (03/12/2026): `scripts/qa-vitrine.cjs`
- **Projeto:** Tropical Superfoods (sem pessoas, telefones ou endereços na dobra).
- **Seção A:** notebook com a captura real, legenda "Projeto real: Tropical Superfoods" e "Ver projetos".
- **Seção B:** Desktop/Tablet/Celular com capturas reais a 1440, 768 e 390 px, rótulo "TROPICAL SUPERFOODS · TABLET" etc., e "Ver ao vivo" em nova aba.
- **Testado em 390, 768 e 1440 px (41 verificações OK):**
  - Imagens dentro das molduras, sem rolagem horizontal, CLS 0.
  - Só a captura do aparelho ativo baixa; tablet e celular só ao escolher (uma vez cada), com pré-carga ao passar o mouse.
  - Setas do teclado trocam de aparelho.
  - Movimento reduzido sem morph.
- **Removido:** a troca automática de aparelho a cada 3 s, que faria o navegador baixar as três imagens sem a pessoa escolher.
- **Texto:** "A maior parte dos clientes chega pelo celular" virou "Muita gente vai abrir o seu site pelo celular", porque não há fonte para a afirmação.

**Lighthouse mobile da home (3 execuções cada):**

| Medição | Desempenho | LCP | CLS | Peso inicial |
|---|---|---|---|---|
| Antes | 98 / 98 / 98 | 2,0–2,1 s | 0 | 201 KB |
| 1ª versão | 97 / 97 / 97 | 2,3 s | 0 | 265 KB |
| Final | 98 / 98 / 98 | 2,1 s | 0 | 202 KB |

Na 1ª versão, o Chrome adiantava a captura de 63 KB por estar perto do topo, e ela disputava banda com o início da página. A versão final reduziu a imagem para 42 KB, usou `fetchpriority="low"` e só dá endereço à imagem a 300 px da tela.

**Peso das imagens novas:** 42 + 39 + 32 = 113 KB no total. Só 42 KB baixam sem clique.
