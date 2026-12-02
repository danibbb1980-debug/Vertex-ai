# Fluir Pilates e Fisioterapia: site (rascunho)

Vite + React + TypeScript + Tailwind. Site estático, sem backend, sem cookies, sem analytics.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

## O que falta para publicar (confirmar com a cliente)

> - **Profissionais:** nome(s), número do CREFITO e formação. Sem isso, o site não mostra nenhuma profissional.
> - **Estética:** o perfil fala em "realce sua beleza". Confirmar se há procedimentos estéticos e o que o CREFITO permite divulgar. Hoje nada de estética aparece.
> - **WhatsApp (31) 9958-0389:** testar o botão em um celular. O número `553199580389` tem um 9 a menos que o formato atual; se não abrir, use `5531999580389` em `whatsapp`.
> - **Logo original** em alta resolução (PNG transparente ou SVG). A marca em `public/marca/` foi redesenhada em vetor a partir da foto, sem a figura humana.
> - **Fotos:** as fotos do espaço vieram do perfil da empresa no Google. Confirmar a autorização de uso. A foto da fachada teve os telefones antigos do letreiro desfocados.
> - **Domínio:** se existir domínio próprio, apontar para o projeto na Vercel e atualizar `siteUrl`, canonical e og:url em `index.html`.

## Como editar

Todo o conteúdo está em `src/config.ts`:

- `whatsapp`, `endereco`, `horarios`, `agenda` (horários do formulário), `atendimentos`, `instagram`, `email`.
- `profissionais` e `foto`: vazios hoje. Preencha para que apareçam na seção "O espaço". Campo vazio não deixa rastro na tela.
- `secoes`: ligue e desligue seções (`true` / `false`).
- `rascunho: false` remove a faixa "Rascunho para avaliação".

## Tirar do modo rascunho (quando aprovado)

1. `rascunho: false` em `src/config.ts`.
2. Remover `noindex` em quatro lugares: metas `robots` e `googlebot` em `index.html`; `public/robots.txt` (trocar `Disallow: /` por `Allow: /`); `public/_headers`; `headers` em `vercel.json`.
3. Atualizar `siteUrl`, canonical, og:url e og:image para o domínio final.

## Marca

- `public/marca/fluir-logo-dark.svg`: com fundo carvão.
- `public/marca/fluir-logo-transparent.svg` / `.png`: para fundo escuro.
- `public/marca/fluir-logo-light.svg` / `.png`: tons escurecidos para fundo claro.
- `public/favicon.svg` e `public/apple-touch-icon.png`.

Letras convertidas em contorno (Great Vibes para "Fluir", Bellefair para a linha de baixo), então os arquivos não dependem de fontes instaladas.
