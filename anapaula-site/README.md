# Site Ana Paula | Fisioterapeuta (rascunho)

Vite + React + TypeScript + Tailwind + motion. Site estático, sem backend, sem cookies, sem analytics.

## Antes de publicar de verdade (PENDÊNCIAS)

> **1. CREFITO.** Pedir o número do registro e preencher `profissional.crefito` em `src/config.ts`. Confirmar se ela pode usar "Dra." (hoje não é usado em lugar nenhum).
>
> **2. Quiropraxia, injetáveis e "fisioterapia regenerativa".** Confirmar com ela e com o CREFITO como a quiropraxia pode ser divulgada (hoje: só o nome e uma frase neutra). Injetáveis e "regenerativa" ficaram DE FORA. A foto com a seringa foi recortada para não mostrar a agulha; não divulgar nada disso sem checar o que o conselho permite.
>
> **3. Preços** não são exibidos (R$ 250, R$ 450, R$ 98, promoção "de R$ 110" ficaram de fora, por regra de publicidade).
>
> **4. WhatsApp** (31) 97157-6465 (`5531971576465`): confirmar que é o número de agendamento.
>
> **5. Logo original** em alta resolução, em PNG transparente ou SVG. O logo atual (`public/logo/`) é uma recriação tipográfica a partir de uma captura de tela.
>
> **6. Fotos:** confirmar por escrito a autorização de uso das 3 fotos do ensaio (`public/img/`).
>
> **7. Domínio próprio:** existe algum para apontar para o site novo?

## Editar conteúdo

Tudo está em `src/config.ts`. Campo vazio (`''` ou `[]`) = o bloco não aparece, sem deixar rastro.

- Ligar/desligar seções: `CONFIG.secoes.<nome> = false`.
- Tirar uma foto: `CONFIG.fotos.hero | sobre | local = ''`.
- Desligar o rascunho (faixa + noindex na meta): `CONFIG.rascunho = false`. **Também** apague `public/robots.txt` (ou troque por `Allow: /`), `public/_headers` e o bloco `X-Robots-Tag` em `vercel.json`.
- Agenda do formulário: `CONFIG.agenda` (dias, blocos de 1 h, `almoco` para excluir horários).
- Depois de trocar o domínio, atualize `CONFIG.siteUrl` (canonical, og:url, og:image e JSON-LD saem dele).

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run preview  # serve dist/ em http://localhost:4173
```

## Logo

`public/logo/`: SVG e PNG (claro, escuro e fundo transparente). Símbolo: círculo azul-petróleo com um arco verde-limão que apoia um ponto.
