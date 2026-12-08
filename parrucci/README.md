# Ale Parrucci Hair & Beauty — rascunho do site

Site estático de uma página (HTML, CSS e JS puros, sem build obrigatório).

- `index.html` — página gerada. Para editar serviços, mude `build/services.py` e rode `python3 build/render.py`.
- `build/template.html` — modelo da página.
- `assets/` — CSS, JS, logo vetorizada (SVG) e fotos otimizadas (WebP).
- `DESIGN.md` — cores, tipografia, espaçamento e componentes.

Para publicar como site final: remova a faixa de rascunho, a meta `robots noindex` (template) e o cabeçalho `X-Robots-Tag` em `vercel.json`.
