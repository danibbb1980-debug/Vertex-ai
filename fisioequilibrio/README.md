# FisioEquilíbrio | Fisioterapia & Pilates (rascunho)

Site de página única da FisioEquilíbrio, em São João da Boa Vista - SP. Vite + React + TypeScript + Tailwind + motion, 100% estático, sem backend, sem cookies e sem analytics.

## Antes de publicar de verdade (pendências)

> **1. Conferir a grafia da rua.** Google e Instagram dizem **"R. Santa Maria, 46"**; o banner da clínica diz **"Santa Mariana"**. O site usa "Santa Maria". Corrija em `src/config.ts` → `endereco.rua` e no título da seção "A clínica" (`src/App.tsx`, componente `Clinica`).
>
> **2. Autorização das fotos.** As 7 fotos em `referencias/fotos/` foram recortadas de capturas do Instagram/Google enviadas para este rascunho. Confirmar com a clínica que podem ser usadas e **quem aparece nas fotos de exercício** (se for paciente, é preciso autorização por escrito ou retirar a foto, conforme as normas do COFFITO/CREFITO). Pedir os arquivos originais, em resolução maior.
>
> **3. Logo original.** A logo foi **vetorizada** a partir do recorte do Instagram (`referencias/logo/logo-completa.svg` e `simbolo.svg`): o símbolo foi traçado em curvas e os textos recompostos em Lato. Fica nítida em qualquer tamanho, mas é uma reconstrução: se a clínica tiver o arquivo original (AI, SVG, PDF ou PNG grande), substitua os SVGs por ele.
>
> **4. Link oficial do Google Maps** da clínica (`mapsUrl` no config). Hoje o botão "Como chegar" usa a busca pelo endereço.
>
> **5. Serviços e recursos a divulgar.** Confirmar com Erika e Ana Carolina quais serviços e recursos (liberação miofascial, ventosaterapia, bambuterapia etc.) querem divulgar, conforme as normas de publicidade do COFFITO/CREFITO.
>
> **6. Atendimento a domicílio?** Perguntar se oferecem; hoje o site não menciona.
>
> **7. Identificar as profissionais na foto da equipe**, se quiserem legenda com nomes por posição (hoje a legenda não diz quem é quem).

## Editar o conteúdo

Tudo fica em `src/config.ts`. Campo vazio (`''` ou lista vazia) não aparece na tela: a seção ou o item some e o layout se reorganiza.

- **Ligar/desligar seções:** `CONFIG.secoes` (`servicos`, `espaco`, `clinica`, `equipe`, `comoFunciona`, `duvidas`, `contato`, `agendar`, `ctaFinal`).
- **Desligar o rascunho:** `CONFIG.rascunho = false` tira a faixa e muda as metas para `index, follow`. Também **apague** `public/robots.txt` (ou troque por `Allow: /`), o `X-Robots-Tag` de `public/_headers` e o bloco `headers` de `vercel.json`.
- **URL do site:** `CONFIG.siteUrl` (usada em canonical, og:url, og:image e JSON-LD).
- **WhatsApp:** `CONFIG.whatsapp` (principal, usado no formulário) e `CONFIG.contatos`.
- **Horários:** `CONFIG.horarios.dias` (alimenta o seletor de data e os horários do formulário) e `CONFIG.horarios.resumo` (texto exibido). Para pausa de almoço, preencha `almoco: { inicio: '12:00', fim: '13:00' }`.

## Fotos

- Coloque a foto em `referencias/fotos/nome-da-foto.png|jpg` e escreva o texto alternativo em `CONFIG.legendas['nome-da-foto']`.
- `npm run build` gera as versões WebP em `public/fotos/` e a foto entra **sozinha** na galeria "O espaço".
- Foto individual de profissional: coloque o arquivo em `referencias/fotos/` e preencha `foto` em `CONFIG.profissionais`.
- `fotoHero`, `fotoFachada` e `fotoEquipe` escolhem as fotos do topo, da seção "A clínica" e de "Quem atende".

## Logo

- `referencias/logo/logo-completa.svg` (selo redondo com textos) e `referencias/logo/simbolo.svg` (só figura e arcos) são as versões usadas no site.
- O build copia os SVGs para `public/` e gera `favicon-32.png`, `apple-touch-icon.png` e `logo-512.png` a partir deles.
- Para refazer a vetorização a partir do PNG: `pip install opencv-python-headless potracer fonttools brotli` e `python3 scripts/logo-vetor.py`.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ (fotos + checagem de tipos + build)
npm run preview  # serve dist/
```

## Formulário "Solicitar agendamento"

Só monta a mensagem e abre `wa.me` em nova aba. Nada é enviado a servidor nem salvo no navegador. Sábado e domingo são recusados no campo de data; os horários vão de 08:00 a 18:00 em blocos de 1 hora.
