# DESIGN.md — O BRABO! Barbearia · Unidade Poços de Caldas

Direção: **a placa acesa da fachada**. O site é a fachada da Rua Pernambuco, 674 em versão web:
preto puro, amarelo da logo e letra condensada inclinada. A única ousadia é a **barra amarela**
inclinada que sublinha a logo; ela vira o elemento estrutural do site inteiro. Todo o resto fica quieto.

## Cores (com função)

| Token | Hex | Função |
|---|---|---|
| `--preto` | `#000000` | Fundo da página. Igual ao fundo da logo, para a logo "flutuar" sem caixa. |
| `--amarelo` | `#F3B520` | Extraído da logo (mediana dos pixels amarelos). Botão principal, barras, fundo da tabela de serviços, estrelas. Nunca como texto pequeno sobre branco. |
| `--branco` | `#FFFFFF` | Títulos e texto principal sobre preto. |
| `--cinza` | `#A6A6A6` | Texto secundário sobre preto (contraste 8,9:1). |
| `--grafite` | `#1C1C1C` | Única superfície elevada: linha de horário de hoje, mapa, cartão sem foto. |
| `--linha` | `#2E2E2E` | Divisórias sobre preto. Sobre amarelo, divisórias são `rgba(0,0,0,.22)`. |

Contraste: preto/amarelo 11,4:1, branco/preto 21:1, cinza/preto 8,9:1. Texto sobre amarelo é sempre preto.
Sem gradientes decorativos; o único degradê é a sombra que escurece a foto do hero para a leitura.

## Tipografia

- **Display**: Barlow Condensed 800 itálico, caixa alta, `letter-spacing: -0.01em`, `line-height: .86`.
  É a mesma família visual da logo (grotesca condensada inclinada). Só para títulos, preços e nomes.
- **Apoio**: Barlow Condensed 600 normal, caixa alta, tracking +0.04em — só para metadados curtos (duração, dia da semana).
- **Texto**: Manrope 400/600/800. Frases em caixa normal. Medida máxima 62ch.
- Escala (clamp, mobile → desktop): Hero 4.4rem → 9.5rem · H2 3rem → 6rem · H3 1.9rem → 2.4rem · texto 1rem → 1.0625rem · meta .8125rem.
- Fontes self-hosted (woff2, subset latin), `font-display: swap`, as duas críticas com preload.

## Espaçamento

Base 4px. Escala: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 112.
Seções: `padding-block: clamp(72px, 12vw, 144px)`. Margem lateral: `clamp(20px, 5vw, 64px)`. Largura máxima 1240px.

## Raio e forma

- Raio **0** em fotos, barras e tabela — a marca é angular.
- Raio **999px** só em botões (pílula), para diferenciar ação de conteúdo.
- Inclinação da marca: `skewX(-12deg)` nas barras (mesmo ângulo das letras da logo).

## Componentes

- **Barra** (`.bar`): retângulo amarelo inclinado, 10–14px de altura, sob títulos. No hero ela "desenha" da esquerda para a direita no carregamento (a única animação automática).
- **Botão principal**: pílula amarela, texto preto Manrope 800, altura mínima 52px. Texto sempre "Agendar pelo AppBarber" ou "Agendar".
- **Botão secundário**: pílula com contorno branco 1.5px, texto branco. Usado para WhatsApp e "Como chegar".
- **Tabela de serviços**: bloco amarelo de largura total, linhas nome ···· preço com pontilhado, duração em meta. Grupos com título display preto.
- **Retrato**: foto em preto e branco (CSS `grayscale`), nome em display sobre barra amarela que cruza a base da foto. Ao focar/passar o mouse a foto ganha cor.
- **Retrato sem foto**: mesmo tamanho, fundo grafite, nome em display grande ocupando o quadro. Sem avatar genérico.
- **Barra fixa de agendamento**: aparece depois do hero. Mobile: barra inferior com "Agendar" (amarelo) + WhatsApp. Desktop: pílula no canto inferior direito.

## Movimento

- Uma única sequência no carregamento: barra do hero desenha (600ms), título sobe 12px com fade (400ms).
- Interações respondem à ação: hover/foco em retratos (cor), linhas da tabela (barra lateral), botões (deslocamento 2px).
- Vídeos tocam mudos só quando visíveis.
- `prefers-reduced-motion: reduce` → sem animações, sem autoplay (vídeos mostram o pôster e controles).

## Acessibilidade

Foco visível: contorno amarelo 3px com offset 3px (sobre amarelo, contorno preto). Alvos de toque ≥ 48px.
Todas as imagens com `alt` descritivo; imagens decorativas com `alt=""`.
