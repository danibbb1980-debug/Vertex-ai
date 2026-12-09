# Elite Barber Shop: design

Ponto de partida: o salão de verdade. Parede de tijolo branco, letreiro cursivo
"Elite", cadeiras pretas capitonê, quadro de preços preto, poste de barbeiro.
O site é esse salão em forma de página, não um template "dark luxury".

## Cores (com função)

| Token | Hex | Função |
|---|---|---|
| `--preto` | `#000000` | Fundo do hero, quadro de preços, planos, horários e rodapé. Preto puro, como o vinil das cadeiras. |
| `--grafite` | `#1C1C1C` | Linhas, divisórias e campos sobre o preto. |
| `--tijolo` | `#ECEBE8` | Fundo claro, frio, da parede de tijolo branco. Nunca creme. |
| `--rejunte` | `#D9D7D2` | Linhas do padrão de tijolo e bordas sobre o claro. |
| `--tinta` | `#141414` | Texto sobre o claro. |
| `--tinta-2` | `#55534E` | Texto secundário sobre o claro (AA). |
| `--giz` | `#B4B2AD` | Texto secundário sobre o preto (AA). |
| `--poste` | `#C8102E` | Vermelho do poste: botões (texto branco, 5,9:1), listras, detalhes. |
| `--poste-claro` | `#FF5A6A` | Vermelho para texto pequeno sobre o preto (AA). |

Sem gradientes decorativos. A única "degradê" é a máscara preta sobre a foto do
hero, para dar leitura ao texto.

## Tipografia

- **Yellowtail**: só o nome "Elite" e o nome dos barbeiros. É o letreiro da parede.
- **Barlow Condensed 600/700**: títulos em caixa alta, como letreiro de
  barbearia. Entrelinha 0,92 nos títulos grandes.
- **Manrope 400/500/700**: corpo, preços, formulário. 16–18px, entrelinha 1,6,
  linhas até ~68 caracteres.
- Escala: 14 / 16 / 18 / 22 / 30 / 44 / clamp(56–128). Fontes servidas do
  próprio domínio, com `font-display: swap`.
- Sem rótulos em caixa alta acima de títulos, sem palavra isolada colorida nos títulos.

## Espaço e grade

- Base 8px. Seções com `clamp(72px, 10vw, 136px)` de respiro vertical.
- Conteúdo em até 1180px; texto corrido em até 34em.
- Alinhamento à esquerda em todo o site. Só o quadro de preços tem colunas
  justificadas (nome … preço), como o quadro físico.

## Raio e bordas

- Raio 2px nos campos e botões: é placa e quadro, não app.
- Botão flutuante do WhatsApp é o único elemento redondo.
- Bordas de 1px em `--rejunte` (claro) ou `--grafite` (escuro). Sem sombras
  cinza genéricas.

## Componentes

- **Faixa de rascunho**: 1 linha (2 no celular), fixa no topo junto do menu,
  fundo `--tijolo`, texto `--tinta` 12–13px.
- **Poste**: listras diagonais vermelho/branco/preto em CSS. Aparece como
  barra vertical no hero (a única animação contínua, lenta, que para com
  `prefers-reduced-motion`) e como fio fino que separa seções escuras.
- **Quadro de preços**: painel preto, grupos (Cortes, Barba e rosto, Química,
  Pigmentação), linhas com pontilhado entre nome e preço. A linha acende ao
  passar o mouse.
- **Planos**: dois blocos diferentes de propósito, o segundo em vermelho
  cheio. Sem periodicidade inventada.
- **Barbeiros**: nomes em Yellowtail grandes, sem foto nem avatar, com
  Instagram quando existe e link para agendar com cada um.
- **Galeria**: grade assimétrica com as fotos reais, legenda só do que se vê.
- **Formulário**: monta a mensagem e abre o WhatsApp. Avisa quando o dia
  escolhido é segunda ou domingo.
- **Botões**: primário vermelho com texto branco; secundário em contorno.
  Foco visível: anel 3px `--poste-claro` com 2px de recuo.

## Movimento

- Uma entrada orquestrada no hero (título sobe e aparece em 600ms).
- Listras do poste deslizam devagar (12s por ciclo).
- Hover só onde há ação: linhas de preço, botões, links.
- Tudo desligado com `prefers-reduced-motion: reduce`.
