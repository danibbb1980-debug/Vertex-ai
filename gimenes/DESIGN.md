# Gimenes Barbershop — DESIGN.md

Direção: **barbearia de couro e latão**. Fundo de couro escuro (preto quente, nunca
preto neutro), texto cor de osso e um único metal: latão envelhecido, a cor da
navalha e dos acabamentos de cadeira de barbeiro. A peça memorável é a **tabela de
preços como quadro de barbearia**: nome, linha pontilhada guia e preço, como os
quadros pintados à mão. Todo o resto fica quieto.

## Cores (com função)

| Token | Hex | Função |
|---|---|---|
| `--couro` | `#15110E` | Fundo da página |
| `--couro-2` | `#1D1814` | Superfícies elevadas: painel de combos, campos do formulário |
| `--osso` | `#EEE7DB` | Texto principal, títulos |
| `--osso-2` | `#B3A898` | Texto secundário, descrições, durações (8,6:1 sobre `--couro`) |
| `--latao` | `#C59D5F` | Ação (botões), preços, foco, detalhes finos. Nunca em blocos grandes |
| `--latao-escuro` | `#9C7A45` | Hover do botão |
| `--linha` | `rgba(238,231,219,.14)` | Fios divisórios e linhas pontilhadas guia |

Sem gradientes decorativos. O único gradiente é funcional: escurecer a foto do hero
para o texto ter contraste.

## Tipografia

- **Playfair Display** (500, 700): títulos, nomes de serviço, preços grandes.
  Serifada de alto contraste, lembra a letra pintada de fachada.
- **Manrope** (400, 500, 600, 700): corpo, rótulos, formulário. Algarismos
  tabulares (`font-variant-numeric: tabular-nums`) em preços e horários.
- `font-display: swap`.
- Escala (mobile → desktop, via `clamp`): 14 · 16 · 18 · 22 · 30 · 44 · 64/88.
- Corpo com 1,6 de entrelinha, linhas até ~65 caracteres.
- Sem caixa-alta em rótulos. Sem destacar uma palavra solta do título com outra cor.

## Espaçamento

Base 4px. Escala: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 112.
Seções: 72px no mobile, 112px no desktop. Margem lateral: 20px mobile, 40px desktop.
Largura máxima do conteúdo: 1160px.

## Raio

- 2px: botões, campos, foto da galeria.
- 999px: só os botões flutuantes (Agendar e WhatsApp).
Nada de cartões arredondados.

## Componentes

- **Botão primário**: fundo latão, texto couro, 48px de altura mínima, 2px de raio.
- **Botão secundário**: fio latão de 1px, texto osso.
- **Linha de serviço**: nome (Playfair) · pontilhado guia · preço (latão). Abaixo:
  descrição curta e duração em `--osso-2`. No hover/foco o pontilhado ganha cor de latão.
- **Combo**: mesma linha, mais a economia calculada a partir dos preços avulsos.
- **Numeração de seção**: algarismo romano pequeno em latão antes do título (I–V),
  porque as seções são uma sequência de leitura da página.
- **Foco visível**: contorno de 2px latão com 3px de afastamento em tudo que é clicável.
- **Textura**: granulado de ruído SVG a 4% de opacidade sobre o fundo (couro).

## Movimento

Um único momento orquestrado: na carga, a foto do hero desce de 1,06 para 1 de escala
e o título sobe em duas linhas. O resto só reage à ação da pessoa (hover, foco).
Com `prefers-reduced-motion: reduce`, nada se move.
