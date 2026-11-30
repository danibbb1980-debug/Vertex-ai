# Fisioclínica Andreza Poveda — site (rascunho)

Site estático em Vite + React + TypeScript + Tailwind. Sem backend, sem cookies, sem analytics.

## ⚠️ O que falta para publicar de verdade

1. **Nome completo, título e número do CREFITO da Andreza.** Na publicidade de fisioterapia, **o registro no CREFITO deve aparecer junto do nome**. Preencha `profissional.titulo` e `profissional.crefito` em `src/config.ts`. Até lá o site mostra só "Andreza Poveda", sem "Dra." e sem registro.
2. **Logo original em alta resolução.** O caduceu foi redesenhado em SVG a partir de um recorte de baixa resolução (`referencias/logo-andreza-referencia.png`). Pedir o arquivo original (vetor ou PNG grande) e comparar.
3. **Fotos autorizadas do espaço.** Hoje há uma foto da profissional (seção "Quem atende"). Fotos do consultório entram melhor do que imagens de banco.
4. **Serviços adicionais.** Quais serviços ela quer divulgar além de fisioterapia e como nomeá-los dentro das normas do COFFITO/CREFITO. Eles entram **só pelo nome**, sem promessa de resultado ("reduz medidas", "modela", "firma a pele" etc. não podem ser usados). Preencha `servicosAdicionais` em `src/config.ts`.
5. Confirmar horários, endereço, e-mail e Instagram.

## Editar conteúdo

Tudo fica em `src/config.ts`. Campo vazio (`''` ou `[]`) = o item não aparece no site, sem deixar espaço ou vírgula sobrando.

- `secoes`: liga/desliga cada seção (`true`/`false`).
- `rascunho`: `false` remove a faixa "Rascunho para avaliação".
- `atendimentos` e `agendamento.opcoesFixas`: opções do formulário.
- `horarios`: dias de atendimento, abertura, fechamento e pausa de almoço (gera os horários do formulário).

## Tirar do modo rascunho (quando aprovado)

O rascunho bloqueia buscadores em três camadas. Para liberar a indexação:

1. `src/config.ts` → `rascunho: false` e `siteUrl` com o domínio final.
2. `index.html` → apague as metas `robots` e `googlebot`; atualize `canonical`, `og:url` e a `url` do JSON-LD.
3. `public/robots.txt` → troque `Disallow: /` por `Allow: /`.
4. `public/_headers` e `vercel.json` → remova o cabeçalho `X-Robots-Tag`.

## Comandos

```bash
npm install
npm run dev
npm run build   # gera dist/
```

Deploy na Vercel: projeto `andreza-rascunho`, diretório raiz `andreza/`, framework Vite, saída `dist`.
