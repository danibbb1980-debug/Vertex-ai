# Lumivo Web — site oficial

Página única, mobile-first, de lumivoweb.com.br. Vite + React + TypeScript + Tailwind 4 + motion, com pré-render estático, servida por um **Cloudflare Worker** (`worker/index.ts`) que entrega os arquivos de `dist/` e o endpoint `/api/lead` (banco D1 `lumivo-leads`).

Contato do site: contato@lumivoweb.com.br · WhatsApp (35) 98448-7206 · Instagram @lumivoweb.

```bash
cd lumivo
npm install
npm run dev          # só o front (sem /api/lead)
npm run dev:worker   # site + Worker + D1 local em http://localhost:8787
npm run build        # typecheck + build + pré-render → dist/
node scripts/qa-quiz.cjs /tmp   # QA do formulário (com o dev:worker rodando)
```

## Conteúdo
Tudo em `src/config.ts`. Campo vazio = bloco não aparece.
- `oferta` e `faq`: fonte única do preço (R$797 em até 6x, R$69/mês a partir do 2º mês). Mesma redação no site, no FAQ e no JSON-LD.
- `site.rascunho: true` liga noindex em 3 camadas e a faixa de rascunho.
- `secoes.projetos`: só ligue com cases reais e autorização por escrito.

## Deploy (Cloudflare Worker `lumivo`)
Na primeira vez, num computador com Node:
```bash
cd lumivo
npm install
npx wrangler login       # abre o navegador para entrar na conta Cloudflare
npm run deploy           # build + wrangler deploy (substitui o Worker "lumivo")
```
O domínio lumivoweb.com.br continua apontado para o Worker `lumivo`. `wrangler.jsonc` já tem o binding do D1. O `_headers` (cache e segurança) é gerado no build.

## Leads do formulário
Um lead é gravado quando a pessoa toca em **Continuar na etapa do WhatsApp** e atualizado a cada etapa seguinte. O campo `estagio` diz até onde ela foi: `contato` → `area` → `tem_site` → `enviado` (tocou em "Enviar pelo WhatsApp").

```bash
npm run leads            # últimos 50 (com utm_* nas colunas novas)
npm run leads:parados    # quem não chegou a enviar
npx wrangler d1 execute lumivo-leads --remote --command "SELECT * FROM leads WHERE whatsapp = '35999998888'"
```
Também dá para ver pelo painel: Cloudflare → Storage & Databases → D1 → `lumivo-leads` → Console.

Proteções do endpoint: só aceita POST JSON de lumivoweb.com.br (CORS restrito), corpo de até 4 KB, validação de cada campo, honeypot e até 5 leads novos por IP a cada 10 minutos (guarda só um hash diário do IP). Sem cookies.

## Pixel da Meta
- **ID:** constante `META_PIXEL_ID` em `src/config.ts` (hoje `1857319625397839`). Vazia = o Pixel não carrega.
- **Único ponto de carga:** `src/analytics/pixel.ts`. Carrega fbevents.js depois do load, quando o navegador está ocioso, com `autoConfig` desligado e sem `<noscript>`.
- **Eventos (só esses, sem dados pessoais):**
  - `PageView`: uma vez por carga.
  - `Contact`: clique em link `wa.me`/`api.whatsapp.com`, por um listener delegado, com `content_name` = cta, rodape, formulario, header, menu ou hero.
  - `Lead`: só quando o `/api/lead` confirma o envio do formulário.
  - `CliqueRascunho` (personalizado, `trackCustom`): clique em qualquer botão "Quero ver meu rascunho", disparado em `App.tsx` ao abrir o formulário, com `content_name` = hero, header, menu ou cta.
- **UTMs:** `utm_*` da URL ficam no `sessionStorage` e vão ao `/api/lead`. No D1 ficam nas colunas `utm_source`, `utm_medium`, `utm_campaign` e `utm_content` (migração `0002_utm.sql`, primeiro toque). Não entram na mensagem do WhatsApp.
- **Teste:** `node scripts/qa-pixel.cjs vazio|teste` com o `dev:worker` rodando. Antes de rodar, troque o ID para vazio (modo `vazio`) ou para um ID de teste (modo `teste`) e refaça o build.
- **No Gerenciador de Eventos da Meta:** deixe a "Correspondência avançada automática" desligada também lá.

Documentos: `PLANO.md`, `DECISOES.md`, `QA.md`.
