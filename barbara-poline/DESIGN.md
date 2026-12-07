# DESIGN.md · Bárbara Poline Advogados Associados

Direção: **escritório discreto, à noite**. O grafite do logo é a sala; o dourado aparece só onde há assinatura (monograma, filetes, ação principal). Seções claras em off-white frio funcionam como papel timbrado, para leitura longa. Nada de cards em grade: o conteúdo é organizado como um índice editorial, com filetes finos.

## Cores (função antes de valor)

| Token | Hex | Função |
|---|---|---|
| `--graphite` | `#2B2B2B` | Fundo das seções escuras (hero, abordagem, rodapé). Cor do logo. |
| `--graphite-2` | `#242424` | Fundo alternativo escuro (rodapé), separação sem borda. |
| `--gold` | `#E0AC5D` | Extraído do logo. Monograma, filetes, botão principal, foco. Nunca em texto corrido sobre claro. |
| `--gold-ink` | `#7A5720` | Dourado escurecido para texto/links sobre fundo claro (contraste 5,7:1 com `--paper`). |
| `--paper` | `#F2F0EC` | Fundo das seções claras (off-white frio, não creme). |
| `--ivory` | `#EEEAE3` | Texto principal sobre grafite (contraste 11,8:1). |
| `--mute-dark` | `#B3ADA3` | Texto secundário sobre grafite (6,3:1). |
| `--ink` | `#2B2B2B` | Texto principal sobre `--paper`. |
| `--mute-light` | `#5C5852` | Texto secundário sobre `--paper` (6,2:1). |
| `--rule-dark` / `--rule-light` | `rgba(224,172,93,.28)` / `rgba(43,43,43,.14)` | Filetes. |

Sem gradientes decorativos. Textura: ruído SVG a 4% de opacidade sobre o grafite.

## Tipografia

- **Cormorant Garamond** (400, 500, 400 itálico): títulos, monograma, números de seção, a frase da abordagem. Alto contraste, editorial.
- **Manrope** (variável 400–700): corpo, navegação, formulários, botões.
- Escala (mobile → desktop, `clamp`): display 2.6→4.6rem / h2 2.1→3.2rem / h3 1.45→1.75rem / corpo 1.0625rem, entrelinha 1.65 / pequeno 0.875rem.
- Medida de linha: máx. 62ch no corpo. Títulos com `text-wrap: balance`.
- Caixa alta só no logotipo (é parte da marca). Rótulos em caixa normal.

## Espaçamento e grade

- Base 8px. Seções: `clamp(5rem, 10vw, 9rem)` vertical.
- Container 1200px, margem lateral `clamp(1.25rem, 5vw, 3rem)`.
- Grade de 12 colunas no desktop; texto alinhado à esquerda sempre. Hero em duas colunas (7/5) a partir de 760px; abaixo disso o retrato vem depois do texto.

## Raio e bordas

- Raio 2px em botões e campos (quase reto, como papelaria). Imagens sem raio.
- Hierarquia por filetes de 1px, não por caixas com sombra. Sem sombras, exceto o botão flutuante.

## Componentes

- **Numeração de seção**: "01" em Cormorant itálico dourado + filete curto + nome da seção em Manrope. Marca a ordem real da página.
- **Botão principal**: fundo `--gold`, texto `--graphite`, 48px de altura mínima. Hover: escurece 8% e o filete interno desliza.
- **Botão secundário**: link sublinhado com filete dourado.
- **Índice de áreas**: linhas com título em serifa grande à esquerda e descrição à direita; filete entre itens; hover move o filete dourado.
- **Etapas da abordagem**: três passos numerados (são sequência de trabalho).
- **Formulário**: campos com só borda inferior, rótulo visível acima, erro em texto abaixo do campo.
- **Botão flutuante de WhatsApp**: 56px, grafite com aro dourado, aparece depois do hero.

## Movimento

- Um momento orquestrado: na carga, o filete dourado do hero se desenha e o título entra em duas linhas (600ms, ease-out).
- Scroll reveal moderado (opacidade + 16px), uma vez por bloco.
- `prefers-reduced-motion: reduce` desliga tudo.

## Linguagem (Provimento OAB 205/2021)

Sóbria e informativa. Sem promessa de resultado, sem comparação, sem depoimentos, sem números inventados.
