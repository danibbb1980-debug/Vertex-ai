# Barber House Bueno — DESIGN.md

Conceito: **a casa**. Um clube privado de um só barbeiro, um cliente por vez.
O site se comporta como o cardápio e a placa de bronze de uma casa antiga:
couro escuro, dourado envelhecido tirado do próprio brasão, tipografia de
gravura e muito silêncio entre as coisas.

## Cores (com função)

| Token | Hex | Uso |
|---|---|---|
| `--ebano` | `#100D0A` | Fundo base (preto quente, nunca cinza). Recebe a textura de couro a 7% |
| `--couro` | `#1A1511` | Superfícies elevadas: cardápio, faixa de horários, barra móvel |
| `--couro-claro` | `#241D17` | Hover de linhas do cardápio, linha do dia atual |
| `--ouro` | `#C9AE76` | Filetes, numeração romana, preços, ícones. Amostrado do brasão (tom médio) |
| `--ouro-claro` | `#E3CB8C` | Fundo do botão principal, brilho do brasão, foco |
| `--ouro-fundo` | `#8C7140` | Bordas duplas, ornamentos discretos |
| `--creme` | `#EFE6D2` | Texto principal e títulos (15,9:1 sobre ébano) |
| `--creme-suave` | `#B8AD97` | Texto secundário (8,4:1 sobre ébano) |
| `--tinta` | `#17120D` | Texto sobre o botão dourado (11:1) |

Sem gradientes decorativos. O único degradê é funcional: escurecer a foto do
hero para o texto ter contraste.

## Tipografia

- **Cormorant Garamond** (500, 600, itálico 500) — títulos e numeração romana.
  Serifada de gravura, ar de clube. Escala 1.333 (quarta perfeita):
  `--t-hero clamp(2.6rem, 6.2vw, 5.4rem)`, `--t-h2 clamp(2.1rem, 4.4vw, 3.6rem)`,
  `--t-h3 1.75rem`, entrelinha 1.05–1.15.
- **Barlow Condensed** (500, caixa alta, tracking 0.18em) — rótulos curtos:
  nomes de dias, duração, "Agendar horário". Ecoa a letra condensada da faixa
  do brasão. Só em rótulos funcionais, nunca como sobretítulo decorativo.
- **Manrope** (400, 500, 600) — corpo, 1.0625rem, entrelinha 1.65, até 62ch.
- `font-display: swap`, apenas os pesos acima.

## Espaçamento e grade

- Base 8px. Escala: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144.
- Seções: `padding-block: clamp(96px, 14vw, 176px)`.
- Contêiner 1180px; texto corrido 62ch; o cardápio 760px.
- Alinhamento à esquerda no conteúdo; centralizado só no brasão, no cardápio e na nota do Google.

## Raio e bordas

- Fotos: arco no topo (`border-radius: 999px 999px 4px 4px`) só na foto do hero,
  como uma janela da casa. Demais fotos: 2px.
- Botões: 2px (placa metálica, não pílula). Botão flutuante do WhatsApp: círculo.
- Filetes: 1px `--ouro` a 35% de opacidade; moldura dupla (1px + 1px com 6px de vão)
  apenas no cardápio e no destaque da Barboterapia.

## Componentes

- **Botão principal** — fundo `--ouro-claro`, texto `--tinta`, Barlow Condensed
  caixa alta, 52px de altura mínima. Hover: escurece para `--ouro` e um brilho
  percorre a placa uma vez. Sempre abre o MinhaAgenda.
- **Botão secundário** — contorno 1px `--ouro`, texto `--creme`. Usado para WhatsApp.
- **Numeração romana** — I a VI nas seções, em Cormorant itálico `--ouro`, ao
  lado do título (as seções são de fato uma sequência de visita à casa).
- **Cardápio** — linhas nome · pontilhado · preço, duração abaixo do nome.
  Barboterapia fica em moldura dupla com nota curta.
- **Ornamento** — losango pequeno entre dois filetes (eco da coroa do brasão).
  No máximo um por seção.
- **Barra móvel** — fixa no rodapé em telas < 760px: "Agendar horário" + WhatsApp.
  No desktop, botão flutuante aparece depois do hero.

## Movimento

- Um único momento orquestrado: na carga, o brasão aparece e um brilho dourado
  atravessa-o uma vez; título e botões entram em seguida (total < 1,4s).
- Hover dos botões e linhas do cardápio: 200ms, cor e brilho, sem saltos.
- `prefers-reduced-motion: reduce` desliga tudo.

## Imagens

- Fotos reais dos cortes, tratamento quente e escuro (saturação −14%, vermelho
  +5%, azul −10%). WebP 420/720px com `srcset`, `loading="lazy"` fora do hero.
- Brasão recortado do original em PNG/WebP transparente, sem redesenho.
