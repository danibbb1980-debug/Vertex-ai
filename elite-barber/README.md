# Elite Barber Shop: rascunho de site

Página única, estática (HTML, CSS e JS sem build), para a Elite Barber Shop,
na Av. Champagnat, 1554, em Poços de Caldas (MG). Criada pela Lumivo Web.

- `index.html`: o site. `assets/site.css` e `assets/site.js`: estilo e comportamento.
- `DESIGN.md`: cores, tipografia, espaçamento e componentes.
- `assets/img/emblema-elite.svg`: logo vetorizada a partir do arquivo original.
- Rascunho: `noindex, nofollow` na página e no cabeçalho `X-Robots-Tag` (`vercel.json`).
  Remova os dois ao publicar no domínio oficial e troque a URL em canonical,
  Open Graph, JSON-LD, `sitemap.xml` e `robots.txt`.

## Rodar localmente

```bash
cd elite-barber && python3 -m http.server 8080
```

## Deploy na Vercel

Projeto `elite-rascunho`, Root Directory `elite-barber`, framework "Other",
sem comando de build e com a própria pasta como saída.
