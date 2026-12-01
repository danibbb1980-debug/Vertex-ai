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
npm run leads            # últimos 50
npm run leads:parados    # quem não chegou a enviar
npx wrangler d1 execute lumivo-leads --remote --command "SELECT * FROM leads WHERE whatsapp = '35999998888'"
```
Também dá para ver pelo painel: Cloudflare → Storage & Databases → D1 → `lumivo-leads` → Console.

Proteções do endpoint: só aceita POST JSON de lumivoweb.com.br (CORS restrito), corpo de até 4 KB, validação de cada campo, honeypot e até 5 leads novos por IP a cada 10 minutos (guarda só um hash diário do IP). Sem cookies.

Documentos: `PLANO.md`, `DECISOES.md`, `QA.md`.
