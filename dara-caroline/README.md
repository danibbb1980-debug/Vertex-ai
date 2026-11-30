# Dara Caroline, Fisioterapeuta (rascunho)

Site de página única para Dara Caroline, fisioterapeuta (CREFITO-3/319765-F), em São João da Boa Vista - SP.
Vite + React + TypeScript + Tailwind 4 + motion. Estático, sem backend, sem cookies, sem analytics.

## ⚠️ O que falta para publicar de forma definitiva

1. **Nome completo como ela assina** e se usa "Dra." (hoje: "Dara Caroline", sem "Dra.").
2. **Autorização da foto**: o site usa a foto do perfil da empresa no Google (`public/fotos/dara-caroline.webp`). Confirmar com a Dara que ela autoriza esse uso.
3. **Logo original**, se existir (hoje: marca tipográfica com o arco de movimento, criada para o rascunho).
4. **Confirmação do número de WhatsApp** (19) 99595-1815.
5. **Mapa incorporado**, se ela quiser (hoje: só o botão "Como chegar" com o link do Google Maps).
6. **Confirmação dos serviços e aparelhos** que ela quer divulgar, conforme as normas do COFFITO/CREFITO
   (hoje: só "Fisioterapia" nas quatro áreas de atuação, sem técnicas nem aparelhos).

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run preview  # serve dist/
```

## Editar os dados: `src/config.ts`

Todo o conteúdo vem de `src/config.ts`. **Campo vazio = bloco não aparece** (sem placeholders).

- Contato: `whatsapp` (só números, com 55), `whatsappExibicao`, `instagram`, `email`.
- Endereço: `endereco`, `mapsUrl`.
- Horários: `horarios` (0 = domingo … 6 = sábado; `null` = fechado). O formulário gera os horários a partir daqui,
  em blocos de 1 hora. Se houver almoço, preencha `almoco: { inicio: "12:00", fim: "13:00" }`.
- Áreas, formação, perguntas frequentes: `areas`, `formacao`, `faq`.

### Ligar e desligar seções

`CONFIG.secoes` → `atuacao`, `locais`, `sobre`, `comoFunciona`, `faq`, `contato`, `agendar`, `ctaFinal`.
O link do menu some junto com a seção.

### Adicionar a foto autorizada

1. Coloque a foto em `public/fotos/` (de preferência `.webp`, retrato 4:5, cerca de 640 × 800 px).
2. Em `src/config.ts`: `profissional.foto: "/fotos/nome-do-arquivo.webp"` e ajuste `fotoAlt`.
   A seção "Sobre" passa a mostrar a foto em recorte editorial.

### Mapa incorporado

Cole a URL de incorporação do Google Maps (Compartilhar → Incorporar um mapa → só o `src`) em `mapaIncorporadoUrl`.

### Desligar o rascunho (publicação definitiva)

1. `CONFIG.rascunho = false` (remove a faixa e troca as metas para `index, follow`).
2. `public/robots.txt`: troque `Disallow: /` por `Allow: /`.
3. Remova o `X-Robots-Tag` de `public/_headers` e de `vercel.json`.
4. Atualize `CONFIG.siteUrl` para o domínio final (canonical e Open Graph usam esse valor).
5. Faça um novo build e deploy.

## Deploy

- Vercel: `vercel deploy --prod --yes` dentro desta pasta (projeto `darafisio-rascunho`). `vercel.json` já define o build e o `X-Robots-Tag`.
- Netlify ou outro estático: publique o conteúdo de `dist/` (o `_headers` vai junto).

## Conformidade

Sem depoimentos, preços, promessas de resultado, "especialista", superlativos ou fotos de pacientes, conforme as regras de
publicidade do COFFITO/CREFITO. O formulário não pede telefone, e-mail, CPF nem dados de saúde e não guarda nada:
ele só monta a mensagem e abre o WhatsApp.
