# DESIGN.md · Cachorro Véio Barbearia Tradicional

Direção: **zine de xerox colado na parede da barbearia.** Papel fotocopiado, fita
crepe, adesivo recortado, recado escrito à caneta. O logo já é um desenho em
preto e branco com um círculo turquesa: o site é a parede onde ele está colado.
Nada de luxo, dourado ou cara de app.

## Cores (com função)

| Token | Hex | Função |
|---|---|---|
| `--tinta` | `#000000` | Texto, contornos, botões primários. Preto de verdade, como toner. |
| `--papel` | `#F5F5F2` | Fundo base (folha de xerox, fria, não creme). |
| `--papel-2` | `#E4E4DE` | Folhas sobrepostas, campos de formulário. |
| `--turquesa` | `#23B3CB` | Cor do círculo do logo. Só como **fundo** (marquee, adesivo da nota, foco). Nunca texto sobre papel: contraste 2,4:1. Preto sobre turquesa: 8,9:1. |
| `--chiclete` | `#FF5FA2` | Acento da decoração. Sombra deslocada dos botões, fita, sublinhado à mão. Preto sobre chiclete: 7,4:1. |
| `--quadro` | `#1E4D36` | Moldura verde do quadro de preços. Texto branco sobre ele: 10:1. |
| `--fita` | `rgba(255,95,162,.55)` | Fita adesiva translúcida. |

Sem gradientes. Textura só por ruído SVG (xerox) em baixa opacidade.

## Tipografia

| Papel | Fonte | Uso |
|---|---|---|
| Display | **Rubik Dirt** 400, maiúsculas | H1, H2. Letra suja de xerox que conversa com o lettering do logo. Mínimo 2rem. |
| Rótulo | **Anton** 400 | Itens da tabela de preços, dias da semana, botões. Condensada forte, como letreiro. |
| Mão | **Permanent Marker** | Recados, setas, legendas das fotos. Sempre curto (até 6 palavras). |
| Corpo | **Space Grotesk** 400/700 (variável) | Texto corrido, formulário. 1.0625rem, altura 1.55, até 62ch. |

Escala (mobile → desktop, `clamp`): H1 3rem → 6.5rem · H2 2.25rem → 4rem ·
rótulo 1.25rem → 1.6rem · corpo 1.0625rem · pequeno 0.875rem.
Fontes auto-hospedadas, `font-display: swap`, display em subconjunto.

## Espaçamento

Base 8px: `4 8 12 16 24 32 48 64 96 128`. Seções: 96px mobile, 128px desktop.
Largura máxima do conteúdo 1180px; gutter 20px mobile, 40px desktop.

## Raio e borda

- Papel, fotos e quadro: **raio 0** (é papel cortado).
- Botões: raio 999px (adesivo recortado) com borda 3px preta.
- Adesivos circulares: 50%.
- Bordas sempre pretas, 2–3px. Sem sombra cinza difusa: a única sombra é
  **deslocada e sólida** (`6px 6px 0 var(--chiclete)` ou `var(--tinta)`).

## Componentes

- **Botão WhatsApp**: pílula preta, texto branco Anton, sombra sólida chiclete
  deslocada; no hover/press desloca 3px (some metade da sombra). Alvo mínimo 48px.
- **Foto colada**: borda branca de 8px (papel fotográfico), rotação de −3° a 3°,
  pedaço de fita no topo, legenda à mão embaixo.
- **Quadro de preços**: moldura verde 14px com fio de pendurar, folha de papel
  dentro, linhas com pontilhado ligando serviço ao preço.
- **Adesivo de nota**: círculo turquesa, texto preto, rotação −6°.
- **Marquee**: faixa turquesa com bordas pretas, serviços em Anton, separados
  por uma tesoura desenhada. Para com `prefers-reduced-motion`.
- **Campo**: rótulo visível acima, fundo `--papel-2`, borda 2px preta, foco com
  anel turquesa 3px + deslocamento.

## Movimento

Um momento orquestrado: no carregamento o H1 entra **como carimbo** (escala
1.6 → 1 com leve rotação, 380ms) e o logo cai e gruda. O resto é resposta à
ação: mascote balança no hover, botão afunda no clique. Tudo desligado em
`prefers-reduced-motion: reduce`.

## Princípios

1. Uma coisa memorável por tela; o resto quieto.
2. Humor no texto e nos recados, nunca no que precisa ser claro (preço, horário, endereço).
3. Nenhum dado inventado: só o que está no Google, no Instagram e no briefing.
