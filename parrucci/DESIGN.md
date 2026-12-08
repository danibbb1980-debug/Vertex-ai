# DESIGN.md: Ale Parrucci Hair & Beauty (rascunho)

## Ideia
Um salão boutique de cachos. O site se comporta como o próprio monograma "ap":
curvas longas, contraste fino e grosso, muito ar. O único gesto forte é a
linha de cacho que se desenha uma vez no hero e abraça a foto em arco.
Todo o resto fica calmo: fotos reais grandes, texto editorial, listas limpas.

## Cores (função)
| Nome          | Hex       | Uso |
|---------------|-----------|-----|
| Linho         | `#F4EDE1` | fundo principal (creme quente) |
| Papel         | `#FBF8F2` | fundo de blocos claros, painéis do menu |
| Sálvia        | `#7E836C` | cor do logo; traços, ícones, linhas decorativas, texto grande |
| Sálvia funda  | `#4D5340` | botões, links e textos de destaque (AA 7:1 sobre Linho) |
| Terra         | `#2E2822` | texto principal, faixa de rascunho, rodapé |
| Cacau         | `#5F4E40` | texto secundário (AA 6.6:1 sobre Linho) |

Sem gradientes decorativos. Sálvia clara só em elementos ≥ 24px ou não textuais.

## Tipografia
- Títulos: **Cormorant Garamond** 500/600 (itálico só em citações), escala 1.25.
- Rótulos: **Manrope** 600, caixa alta, `letter-spacing: .22em`, 12–13px, ecoando o anel do logo. Usado com parcimônia: categorias, horários, nomes de função.
- Corpo: **Manrope** 400/500, 16–17px, `line-height 1.65`, medida máx. 64ch.
- `font-display: swap`.

Escala (rem): 0.8125 · 1 · 1.25 · 1.563 · 1.953 · 2.441 · 3.052 · clamp até 5.2 no h1.

## Espaço
Base 8px. Seções: `clamp(72px, 12vw, 160px)` vertical. Contêiner 1200px, margens `clamp(20px, 5vw, 56px)`.

## Raio
- Fotos principais: arco (`border-radius: 999px 999px 0 0` / 40% no topo) — a forma do salão.
- Botões: pílula (999px).
- Painéis: 20px. Nada de raio único em tudo.

## Componentes
- **Faixa de rascunho**: Terra, texto Linho 12.5px, sticky junto ao menu.
- **Botão primário**: pílula Sálvia funda, texto Papel, 48px de altura mínima.
- **Botão secundário**: contorno 1.5px Sálvia funda.
- **Menu de serviços**: abas (role=tablist) roláveis no mobile; cada serviço é uma linha: nome, descrição curta, duração · preço à direita, link "Agendar". Sem cards.
- **Galeria**: grade assimétrica de 8 fotos reais, legenda curta.
- **Flutuantes**: "Agendar" (Trinks) + WhatsApp, aparecem após o hero.

## Movimento
Uma única coreografia: no carregamento, a linha de cacho se desenha (1.8s) e o título entra. Abas trocam com fade curto. Tudo desligado com `prefers-reduced-motion`.
