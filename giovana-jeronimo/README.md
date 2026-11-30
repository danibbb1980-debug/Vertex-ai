# Site Giovana Jeronimo · Fisioterapeuta Domiciliar (rascunho)

Página única para a Dra. Giovana Dominigueti Jeronimo (CREFITO 3/341507-F), fisioterapia domiciliar em
São João da Boa Vista e Águas da Prata - SP. Vite + React + TypeScript + Tailwind 4 + Motion. Estático,
sem backend, sem cookies, sem analytics.

> ## O que falta para publicar de verdade
>
> 1. **Fotos**: as duas fotos usadas vieram de capturas de tela enviadas pelo cliente (recortadas). Pedir os
>    **arquivos originais** e a **autorização de uso de imagem** por escrito.
> 2. **Logo**: a logo foi **recriada em vetor** (`public/brand/`) a partir de um recorte em baixa resolução.
>    Pedir a **logo original em alta resolução** (ou aprovação desta versão recriada).
> 3. **Google Maps**: existe uma página pública no Google Maps que ela queira divulgar? Hoje o link fica em
>    `CONFIG.maps` e está **desligado** (atendimento só a domicílio, sem endereço público).
> 4. **WhatsApp**: confirmar o número (19) 99151-1571.
> 5. **Textos**: conferir todos os textos com as normas de publicidade do **COFFITO/CREFITO**.
> 6. **Sair do rascunho**: ver "Desligar o rascunho" abaixo.

## Rodar

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera dist/ (com HTML pré-renderizado e CSS inline)
npm run preview   # serve dist/ em http://localhost:4173
```

## Editar conteúdo: `src/config.ts`

Todos os dados ficam em `src/config.ts`. **Campo vazio = bloco não aparece** (nada de "em breve" ou espaço vazio).

- Contato: `whatsapp`, `whatsappExibicao`, `instagram`.
- Horários: `horarios` (também geram as datas e horários do formulário). `agendamento.ultimoInicio` define o
  último bloco de 1 h de cada dia; `agendamento.almoco` pode excluir um intervalo.
- Áreas de atendimento: `atendimentos` (texto, mensagem do WhatsApp e rótulo do formulário).
- Formação: `formacao`.

### Ligar e desligar seções
`CONFIG.secoes` tem um `true/false` para cada seção (hero, atendimento, ondeAtendo, comoFunciona, sobre,
duvidas, contato, agendar, ctaFinal). Links do menu somem junto.

### Fotos
Coloque a foto em `public/img/` em duas larguras, `nome-480.webp`, `nome-900.webp` e `nome-900.jpg`
(proporção 4:5), e aponte `profissional.fotoHero` / `profissional.fotoSobre` para `/img/nome`.
Deixe `''` para ocultar. Os originais recortados estão em `referencias/fotos/`.

### Logo
`src/brand/mark.json` guarda o símbolo. `npm run logo` regenera os SVGs (texto em curvas) em `public/brand/`.
`node scripts/render-logo-png.cjs` exporta PNGs em alta resolução e `node scripts/build-og.cjs` refaz a
imagem de compartilhamento `public/og.jpg`.

### Desligar o rascunho (quando for publicar)
1. `CONFIG.rascunho = false` (some a faixa).
2. Remover `noindex` em `index.html` (metas `robots` e `googlebot`), `public/privacidade.html`, `public/404.html`.
3. `public/robots.txt`: trocar `Disallow: /` por `Allow: /`.
4. Remover `X-Robots-Tag` de `vercel.json` e `public/_headers`.
5. Atualizar `CONFIG.siteUrl`, canonical, `og:url`, `og:image` e o JSON-LD para o domínio final.

## Formulário de agendamento
Monta uma mensagem e abre `wa.me` em nova aba. Não envia nada a servidor, não usa localStorage nem cookies.
Se o navegador bloquear a nova aba, aparece o botão "Abrir WhatsApp" com o mesmo link.

## Deploy
Projeto Vercel `giovana-rascunho`, raiz `giovana-jeronimo/`, framework Vite, saída `dist/`.
`vercel.json` envia `X-Robots-Tag: noindex, nofollow` em todas as rotas; `public/_headers` faz o mesmo em
hospedagens compatíveis (Netlify, Cloudflare Pages).
