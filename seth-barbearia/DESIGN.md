# Seth Barbearia: DESIGN.md

The direction is **"praia no meio de Minas"**: a barbershop in the Centro of Poços de Caldas with surfboards on the wall and 70s lettering on the logo. The site should feel like a surf-shop poster, warm and grainy, never like a SaaS template.

## Cores (tiradas do logo)

| Token | Hex | Função |
|---|---|---|
| `--ink` | `#0D2030` | Fundo escuro base (azul-oceano profundo, não preto). Texto sobre papel. |
| `--ink-2` | `#163049` | Superfícies elevadas no escuro (linhas de horário, lightbox). |
| `--sea` | `#3F8EB1` | Azul do símbolo. Só decorativo e em tamanhos grandes (listras, anéis). |
| `--sea-light` | `#7DBBD8` | Azul legível sobre `--ink` (links, estrelas, detalhes). |
| `--sand` | `#D9B784` | Bege-areia do fundo do logo. Faixas, botão secundário, painel de combos. |
| `--paper` | `#F4E7CF` | Papel claro: fundo da seção de serviços e texto sobre `--ink`. |
| `--tangerine` | `#E2762F` | Laranja do pôr do sol. **Só para a ação principal** (Agendar) e a listra quente. |
| `--rust` | `#A3441C` | Laranja legível sobre papel (preços, destaques pequenos). |

Pares aprovados (AA): paper/ink 13,9:1, ink/tangerine 5,4:1, rust/paper 5,5:1, sea-light/ink 7,2:1, ink/sand 9,0:1.
Sem gradientes decorativos. O único "degradê" é o véu escuro sobre a foto do hero, para dar contraste ao texto.

## Tipografia

- **Shrikhand** (display, 400): títulos e nomes dos barbeiros. Itálico gordo dos anos 70, parente do lettering do logo. Nunca no corpo e nunca abaixo de 1.5rem.
- **DM Sans variável** (corpo, 400–700): todo o resto.
- Escala (razão ~1.25, fluida): 0.875 / 1 / 1.125 / 1.375 / clamp(2rem,6vw,3.25rem) para H2 / clamp(2.75rem,9vw,5.5rem) para H1.
- Corpo com 1.6 de entrelinha e no máximo ~65ch por linha. Sem caixa-alta em rótulos e sem rótulo acima dos títulos.
- Fontes auto-hospedadas em woff2 (subconjunto latino), `font-display: swap`; Shrikhand com preload.

## Espaço e raio

- Base de 4px: espaços 8 / 12 / 16 / 24 / 32 / 48 / 72 / 112. Seções com `clamp(72px, 12vw, 128px)` de respiro vertical.
- O raio comunica a hierarquia, em vez de ser um valor único:
  - **Arco** (`999px 999px 28px 28px`): a foto do hero e o mapa, como uma janela de surf-shop.
  - **Círculo**: o logo e os retratos da equipe, ecoando o selo do logo.
  - **Orgânico** (`28px 44px 32px 40px`): painel de combos e fotos da galeria.
  - **Pílula**: botões.
- Sem sombra cinza genérica. A profundidade vem de anéis em listra (tangerina, areia e azul) e do grão.

## Textura

- Grão de papel em SVG `feTurbulence` sobreposto ao corpo (opacidade ~0.09, `mix-blend-mode: overlay`). É estático e não pesa.
- **Listra 70s** (a assinatura do site): três faixas onduladas (tangerina, areia, azul) que fecham o hero e viram a borda da seção de serviços. Aparece com força uma vez só; no rodapé, volta fina.

## Componentes

- **Botão principal**: pílula tangerina com texto ink, 52px de altura e rótulo "Agendar pelo AppBarber". Todos os botões de agendar apontam para o AppBarber.
- **Botão secundário**: contorno areia sobre o escuro, rótulo "Chamar no WhatsApp".
- **Linha de serviço**: nome e duração à esquerda, pontilhado guia e preço à direita (estilo tabela de preço pintada na parede).
- **Painel de combos**: fundo areia com raio orgânico, vem primeiro na seção.
- **Retrato**: círculo de 168px com anel listrado e o nome em Shrikhand abaixo.
- **Flutuantes**: no celular, uma barra fixa com "Agendar" e WhatsApp; no desktop, uma pílula no canto. Ficam escondidos enquanto o botão do hero está visível.

## Movimento

- Um único momento orquestrado: na entrada do hero, o selo gira e assenta, as linhas do H1 sobem e a listra desenha. Leva cerca de 900ms.
- Fora isso, só movimento de resposta: hover dos botões (2px) e abertura da galeria.
- `prefers-reduced-motion: reduce` desliga tudo.

## Foco e toque

- Foco visível: contorno de 3px em `--sea-light` com 3px de afastamento, em todos os interativos.
- Alvos de toque com no mínimo 44×44px.
