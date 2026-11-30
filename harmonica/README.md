# Harmônica Pilates — site (rascunho)

Vite + React + TypeScript + Tailwind 4 + motion. Site estático, sem backend, sem cookies, sem analytics.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

## ⚠️ O que falta para publicar (confirmar com o estúdio)

1. **WhatsApp**: (19) 3631-5172 parece ser fixo. Tem WhatsApp? Se tiver outro número, preencher `whatsapp` em `src/config.ts` (formato `5519XXXXXXXXX`). Com ele preenchido, todos os botões viram "Agendar pelo WhatsApp" e a seção **Pedir horário** (formulário) aparece sozinha.
2. **"Desde 2006"**: confirmar o ano. Se não confirmar, deixar `desde: ""` e o selo some.
3. **Equipe**: nomes, formações e registros (ex.: CREFITO). Preencher `equipe` para a seção aparecer.
4. **Fotos**: as fotos atuais foram recortadas de capturas de tela do Google/Instagram. Pedir as **originais em alta resolução** (estúdio, fachada, aparelhos) e a **autorização de uso**.
5. **Fotos com pessoas** (porta de entrada, aula no cadillac, exercício na barra): só publicar com autorização de imagem de cada pessoa. Sem autorização, use `mostrarFotosComPessoas: false`.
6. **Logo original** em vetor. A logo atual foi **recriada em SVG** a partir da fachada (`public/logo-harmonica.svg`, `src/brand/Logo.tsx`).
7. **Aula experimental**: existe? É gratuita? (`aulaExperimental`, hoje `false`; o site não promete nada).
8. **Conselho de classe**: revisar o texto com as normas de publicidade do conselho da equipe (ex.: COFFITO/CREFITO).

## Editar o conteúdo

Tudo fica em `src/config.ts`: telefone, WhatsApp, endereço, link do Maps, horários, Instagram.
Campo vazio = o bloco não aparece. Os horários alimentam o site, o JSON-LD e o formulário.

- **Ligar/desligar seções**: `secoes` (`estudio`, `galeria`, `comoFunciona`, `espaco`, `equipe`, `duvidas`, `contato`, `agendar`, `ctaFinal`).
- **Tirar do modo rascunho**: `rascunho: false` e remover o noindex em 4 lugares:
  `index.html` (metas robots/googlebot), `public/robots.txt`, `public/_headers` e `vercel.json` (`X-Robots-Tag`).
- **URL definitiva**: `siteUrl` (canonical, og:url, og:image e JSON-LD usam esse valor).

## Marca

`scripts/outline.py` converte "HARMÔNICA" e "PILATES" (Belleza, condensada) em contornos SVG, e o traço em S com o ponto foi redesenhado à mão. Paleta: areia `#F4EEE6`, café `#4B3029`, terracota `#B9755B` (só fios e pontos), folha `#3F5B45`, cinza-quente `#6B6A66`.
Fontes: Bellefair (títulos) e Hanken Grotesk (texto), auto-hospedadas via `@fontsource`.

## Deploy (Vercel)

Projeto Vite, saída `dist/`. `vercel.json` já define build, saída e o cabeçalho `X-Robots-Tag: noindex, nofollow`.
Se o projeto for importado a partir do repositório, usar **Root Directory = `harmonica`**.
