# Barbearia Don Pablo — rascunho (Lumivo Web)

Página única estática para a Barbearia Don Pablo (São João da Boa Vista - SP).
HTML, CSS e JS puros, sem build. Direção visual em `DESIGN.md`.

- `index.html` — conteúdo, SEO (title, description, Open Graph, JSON-LD BarberShop).
- `styles.css` — tokens e componentes.
- `main.js` — menu, abas de serviço (teclado), "aberto agora", contador.
- `img/` — fotos reais (Google Maps / Instagram da barbearia) e retratos da equipe (AppBarber).

## Rascunho

Enquanto for rascunho: `<meta name="robots" content="noindex, nofollow">` e o
cabeçalho `X-Robots-Tag` em `vercel.json`. Ao aprovar, remova os dois, a faixa
`.draft` e troque `donpablo-rascunho.vercel.app` pelo domínio oficial
(canonical, og:url, og:image, JSON-LD, sitemap e robots).

## Deploy na Vercel

Projeto `donpablo-rascunho`, Root Directory = `don-pablo`, framework "Other",
sem comando de build.
