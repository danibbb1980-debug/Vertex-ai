# DESIGN.md — Alex Novaes Barbearia (rascunho)

Direção: **parede de barbearia de rua à noite**. Concreto escuro, a caveira barbuda em
branco osso como único ponto de luz, e dois postes de barbeiro emoldurando o hero como no
logo original. O vermelho e o azul do poste só aparecem nas listras, nunca em blocos.
A tabela de serviços imita a placa de preços pintada na parede: nome, pontilhado, preço.

## Cores (função)
| Token        | Hex       | Função |
|--------------|-----------|--------|
| `--concreto` | `#17181B` | Fundo da página (com ruído de concreto a 6%) |
| `--grafite`  | `#222428` | Superfícies elevadas: faixa de rascunho, mapa, menu móvel |
| `--fio`      | `#3A3C42` | Linhas finas, bordas, pontilhado da tabela |
| `--osso`     | `#EFE8DA` | Texto principal, botão principal (texto `--tinta`) |
| `--po`       | `#A8A296` | Texto secundário, durações, legendas (7,1:1 sobre concreto) |
| `--tinta`    | `#141312` | Texto sobre osso |
| `--poste-vermelho` | `#C4302B` | Só em listras do poste e no anel de foco |
| `--poste-azul`     | `#2D5BA6` | Só em listras do poste |

Sem gradientes decorativos. A única "luz" é um halo radial muito fraco atrás da caveira.

## Tipografia
- **Pinyon Script** — o nome "Alex Novaes" e os nomes da equipe. Nunca em texto corrido.
- **Rye** — títulos de seção e categorias do menu (letra ornamentada de placa). Caixa normal, sem tracking extra.
- **Manrope** 400/600/700 — corpo, preços, botões.
- Escala (1.25): 14 · 16 · 20 · 25 · 31 · 39 · 49 · 61 px. Corpo 17px / 1.6. Linhas ≤ 68ch.
- Preços em Manrope 700 com `font-variant-numeric: tabular-nums`.

## Espaçamento
Base 8px. Seções: 96px (desktop) / 72px (mobile). Gutter 24px; largura máxima 1120px.

## Raio
- Botões: 999px (pílula, ecoa o poste cilíndrico).
- Fotos: 2px (quase reto, como impressão colada na parede).
- Mapa: 2px. Nada de cartões arredondados.

## Componentes
- **Faixa de rascunho**: fixa no topo, 32px, grafite, texto osso 13px. Acima do header.
- **Header**: transparente sobre o hero, ganha fundo concreto ao rolar. Caveira 28px + nome em script.
- **Botão principal** "Agendar pelo AppBarber": osso sobre tinta, pílula, altura 52px.
- **Botão secundário** WhatsApp: contorno osso 1px, texto osso.
- **Postes**: `repeating-linear-gradient` 45° vermelho/osso/azul, 14px de largura, girando devagar (pausa com `prefers-reduced-motion`).
- **Tabela de preços**: linha = nome · pontilhado (`--fio`) · preço; duração abaixo do nome em `--po`.
- **Equipe**: nomes em Pinyon Script 49px, separados por uma listra fina de poste. Sem avatares.
- **Galeria**: grade editorial com tamanhos variados, fotos com contraste +8% e leve dessaturação.
- **Flutuantes**: no mobile, barra inferior com "Agendar" (osso) + WhatsApp (ícone). No desktop, pílula no canto inferior direito depois do hero.

## Movimento
Um único momento orquestrado: ao carregar, a caveira sobe do escuro, o nome aparece e os
postes começam a girar. Fora isso, só respostas a ações (hover de botão, foco). Tudo
desligado em `prefers-reduced-motion: reduce`.

## Acessibilidade
Contraste AA em todo texto, foco visível (anel osso 2px + sombra vermelha), alvos ≥ 44px,
`alt` descritivo em todas as fotos, links externos com `rel="noopener"`.
