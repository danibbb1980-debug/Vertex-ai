# Major 01 Barbershop: design system

Direção: **letreiro de barbearia antiga sob luz de vitrine**. O site herda o emblema da casa (cromado envelhecido, vermelho do "01", faixa de fita, estrelas pequenas) e o organiza como a parede de uma barbearia: um quadro de preços, fotos em moldura, uma placa de horários. O único elemento chamativo é o **poste de barbeiro** (listras vermelho/cromado/azul), usado como faixa de assinatura; todo o resto fica sóbrio.

## Cores (extraídas do logo)

| Token | Hex | Função |
|---|---|---|
| `--ink` | `#050505` | Fundo da página (o preto do emblema) |
| `--panel` | `#121110` | Superfícies elevadas: quadro de preços, placa de horários |
| `--line` | `#2A2724` | Bordas e fios de 1px |
| `--chrome` | `#E4E1D3` | Texto principal e títulos (cromado do lettering) |
| `--steel` | `#A9A496` | Texto secundário, durações, legendas (AA sobre `--ink` e `--panel`) |
| `--red` | `#A3301F` | Vermelho do "01": fundo do botão principal (texto `--chrome`, 5,9:1) |
| `--red-bright` | `#E0614D` | Vermelho para texto/ícones sobre preto (AA) |
| `--pole-blue` | `#3E65A2` | Só na faixa do poste. Nunca em texto ou botão |

Sem gradientes decorativos. O único gradiente é o brilho cromado do título (linear, cinzas) e o véu escuro sobre fotos (para legibilidade).

## Tipografia

- **Display:** Alfa Slab One 400. Títulos, preços, números do horário. Serifa de laje grossa, cara de letreiro pintado; conversa com o "MAJOR" do emblema sem imitá-lo.
- **Texto:** Manrope 400/600/700. Corpo, botões, navegação.
- Escala (mobile → desktop, `clamp`): H1 2.4 → 4.6rem · H2 1.9 → 3rem · H3 1.15 → 1.35rem · corpo 1rem/1.6 · pequeno .875rem.
- Caixa normal (sentence case). Nada de rótulos em caixa-alta espaçada; a fita "Desde 2023" é a única exceção porque vem do emblema.
- Medida de linha ≤ 62ch.

## Espaço, raio, sombra

- Base 8px. Seções: 96px (mobile 72px). Gutter 20px mobile / 40px desktop. Largura máx. 1180px.
- Raio: 2px em molduras e quadro (objetos de parede, quase retos); 999px apenas nos botões (pílula de vitrine). Sem raio intermediário.
- Sombra: nenhuma sombra genérica. Profundidade vem de borda dupla (fio `--line` + recuo de 6px), como moldura de quadro.

## Componentes

- **Botão principal** "Agendar horário": pílula `--red`, texto `--chrome` 700, altura mín. 52px, ícone de calendário opcional. Sempre leva ao inBarber.
- **Botão secundário** WhatsApp: pílula com contorno `--line`, texto `--chrome`.
- **Faixa do poste**: barra de 10px com listras diagonais vermelho/cromado/azul; desliza lentamente (para com `prefers-reduced-motion`).
- **Quadro de preços**: painel `--panel` com moldura dupla e cantos chanfrados; linha = nome · pontilhado · preço (Alfa Slab), duração abaixo em `--steel`.
- **Estrela separadora**: estrela de 5 pontas de 10px em `--steel`, entre itens de rodapé e na fita.
- **Moldura de foto**: borda 1px `--line` + recuo de 6px; legenda curta abaixo.
- **Placa de horários**: tabela de dias, indicador "Aberto agora / Fechado agora" calculado no fuso de São Paulo.
- **Barra de ação flutuante**: mobile = barra inferior fixa (Agendar + WhatsApp); desktop = pílula flutuante após o hero.

## Movimento

Um momento só: no carregamento, o título recebe uma passada de brilho cromado (1 vez, 1.4s) e a faixa do poste gira. Hover: botões clareiam; fotos ganham leve zoom (1.03). Tudo desligado com `prefers-reduced-motion: reduce`.

## Acessibilidade

Contraste AA em todo texto, foco visível (contorno 2px `--chrome` + offset 3px), alvos ≥ 44px, `alt` descritivo, link "Pular para o conteúdo".
