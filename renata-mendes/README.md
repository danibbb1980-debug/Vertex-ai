# Renata Mendes | Fisioterapia (rascunho)

Site de página única em Vite + React + TypeScript + Tailwind + motion. É estático: não tem backend nem banco de dados e não usa analytics nem cookies.

## Antes de publicar: o que confirmar com a profissional

- **CREFITO-4 339809-F**: conferir o número e o formato. Ele aparece junto do nome no hero, em Sobre, no rodapé e no JSON-LD.
- **Perito forense**: o perfil usa esse título, mas o site **não** usa. Confirmar se ela quer divulgá-lo e se tem o registro correspondente.
- **Massagem modeladora, redutora, endermologia e lipo enzimática**: confirmar com ela e com o CREFITO o que pode ser divulgado. Hoje só "massagem modeladora" aparece, sem descrever efeito. As outras três ficaram de fora.
- **WhatsApp (31) 99402-4590**: confirmar o número (o link usa `5531994024590`, com 13 dígitos).
- **Logo**: a marca foi redesenhada (`brand/`). Pedir o logo original em alta resolução, ou a aprovação desta versão.
- **Fotos**: as duas fotos vieram de capturas de tela. A do consultório tinha a marca d'água "Caetano" e foi recortada acima dela. Pedir os arquivos originais e a autorização do fotógrafo.
- **Domínio**: verificar se existe domínio próprio que possa apontar para o site novo.

## Como editar

Todos os dados ficam em `src/config.ts`. Campo vazio (`""` ou `[]`) faz o bloco correspondente sumir, sem deixar rastro.

- `CONFIG.secoes`: liga e desliga cada seção (`true` ou `false`).
- `CONFIG.rascunho = false`: remove a faixa de rascunho. Para indexar no Google, remova também o `noindex` em `index.html`, `public/robots.txt`, `public/_headers` e `vercel.json`.
- `CONFIG.siteUrl`: URL absoluta usada em canonical, og:url, og:image e JSON-LD.
- `CONFIG.foto`: caminho das fotos em `public/img/`. Vazio = sem foto.
- `CONFIG.agenda`: horários de início que o formulário oferece em cada dia da semana (0 = domingo).

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

## Marca

- `brand/logo-renata-mendes.png` e `brand/logo-renata-mendes-negativo.png`: monograma R + coluna vertebral + M, em círculo fino, com "Renata Mendes" em Gloock e "Fisioterapia".
- `public/favicon.svg`: a coluna em fundo verde-musgo.
