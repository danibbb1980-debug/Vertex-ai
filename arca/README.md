# Arca Fisioterapia Especializada (rascunho)

Site de página única da clínica de Fernanda Maltempe (CREFITO 3/221720-F), em São João da Boa Vista - SP.
Vite + React + TypeScript + Tailwind + motion. Estático, sem backend, sem cookies, sem analytics.

## ⚠️ O que falta para publicar

Confirmar com a Fernanda antes de tirar do modo rascunho:

1. **Fotos autorizadas**, principalmente do espaço da clínica. A foto da Fernanda em
   `referencias/fotos/fernanda.jpg` foi recortada de um post do Instagram dela (selfie de máscara, espelhamento
   corrigido): **confirmar a autorização** ou trocar por uma foto profissional no mesmo arquivo.
2. **Logo original em alta resolução.** A marca do site foi recriada em vetor a partir de um recorte
   do WhatsApp (`referencias/logo-arca-referencia.png`). Com o arquivo original, conferir a fidelidade.
3. **Qual Instagram exibir.** Hoje: `@arcafisioterapiaepilates`. O perfil pessoal não é linkado.
4. **Link oficial do Google Maps** (perfil da clínica). Hoje "Como chegar" usa uma busca pelo endereço.
5. **Quais recursos ela realmente oferece.** Pergunta para ela:
   *"Destes, quais você oferece hoje: liberação miofascial, terapias manuais, recovery, quiropraxia,
   dry needling, Pilates?"* Marque `confirmado: true` em `CONFIG.recursos`. Só os confirmados aparecem.
6. **Conferência das normas do COFFITO/CREFITO para divulgação** (textos, formação e uso do nome
   "Especializada" da clínica).

## Rodar

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # gera dist/ (pré-renderizado, com /privacidade e /404)
npm run preview    # serve o dist em http://localhost:4173
npm run typecheck
```

## Editar dados: `src/config.ts`

Todos os dados do site ficam em `src/config.ts`. **Campo vazio = o bloco não aparece** e o layout se
reorganiza (sem placeholders).

- **Ligar/desligar seções:** `CONFIG.secoes` (`atuacao`, `atendimento`, `sobre`, `comoFunciona`, `duvidas`,
  `contato`, `agendar`, `ctaFinal`, `espaco`).
- **Recursos/técnicas:** `CONFIG.recursos`, campo `confirmado`.
- **Horários:** `CONFIG.horarios`. O formulário gera os horários em blocos de 1 hora a partir daqui e
  bloqueia os dias sem atendimento. Para um intervalo de almoço, preencha `intervalo`.
- **Google Maps oficial:** `CONFIG.endereco.mapsUrl`.
- **Perguntas frequentes:** `src/components/Duvidas.tsx` (lista `FAQ`).

### Adicionar fotos autorizadas

Coloque os arquivos (jpg, png, webp) em `referencias/fotos/` e rode `npm run build`:

- um arquivo chamado `fernanda.jpg` (ou `fernanda-*.jpg`) vira a foto da seção "Sobre";
- os demais aparecem na seção "O espaço" (até 5 fotos).

Nunca use fotos do Instagram ou de banco de imagens sem autorização.

### Tirar do modo rascunho

1. Em `src/config.ts`: `rascunho: false` e `siteUrl` com o domínio definitivo.
   Isso remove a faixa, troca as metas para `index, follow` e gera `robots.txt` liberado e `sitemap.xml`.
2. Remova o cabeçalho `X-Robots-Tag` de **`vercel.json`** e de **`public/_headers`** (são estáticos).
3. `npm run build` e publique.

## Publicar

- **Vercel:** `vercel deploy --prod --yes` dentro desta pasta (o `vercel.json` já define build e saída).
  Depois do primeiro deploy, confira se `CONFIG.siteUrl` bate com a URL e faça novo deploy.
- **Qualquer hospedagem estática:** envie o conteúdo de `dist/` (o `_headers` funciona em Netlify e
  Cloudflare Pages).

## Arquivos de apoio

- `scripts/gen_brand.py`: regenera a marca vetorial (`src/brand/paths.ts`) a partir das fontes Gloock e
  Allura (`pip install fonttools brotli`; `npm run brand`).
- `scripts/og.mjs`: regenera `public/og.png` e os ícones.
- `scripts/shots.cjs`, `scripts/form-test.cjs`, `scripts/audit.cjs`: verificações com Playwright
  (screenshots, fluxo do formulário, links e termos proibidos) contra `npm run preview`.
