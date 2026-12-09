# Don Pablo — DESIGN.md

Rascunho Lumivo Web. Página única, estática (HTML + CSS + JS, sem build).

## Ideia central

A barbearia já tem uma identidade forte: laranja de placa, preto de cadeira de
couro, letreiro cursivo e a navalha do logo. O site trata isso como uma
**tabela de preços de balcão** bem iluminada: fundo preto, texto claro, laranja
só onde há ação ou destaque. O único gesto ousado é a **navalha** (a lâmina do
logo) usada como régua: sublinha a aba ativa, separa o hero do resto e marca os
destaques do cardápio. Todo o resto é disciplinado.

## Cores (com função)

| Nome      | Hex       | Função |
|-----------|-----------|--------|
| Laranja Don | `#FE7303` | Ação (botões "Agendar"), aba ativa, preço em destaque, navalha. Nunca fundo de seção inteira, exceto a faixa do Don Club Week. Texto sobre ele é sempre preto (contraste 7,9:1). |
| Preto     | `#000000` | Fundo base. Texto sobre laranja. |
| Grafite   | `#161616` | Superfícies elevadas (painel de serviços, mapa, faixa de rascunho). |
| Linha     | `#2E2E2E` | Bordas e réguas de 1px. |
| Osso      | `#F2F0EC` | Texto principal sobre preto (18,6:1). |
| Cinza     | `#A3A3A3` | Texto secundário, durações (8,3:1 sobre preto). |

Sem gradientes decorativos. O único degradê é o escurecimento da foto do hero,
necessário para legibilidade.

## Tipografia

- **Kaushan Script** — só para o slogan e para os nomes dos barbeiros. Tem o
  mesmo pincel do lettering do logo. Nunca em parágrafos.
- **Barlow Condensed 600/700** — títulos de seção, nomes de serviço, preços,
  números. Caixa alta só nos títulos de seção (h2), com tracking 0.02em.
- **Manrope 400/600/700** — corpo, botões, descrições.

Escala (mobile → desktop, `clamp`):
`slogan 3rem→6rem · h2 2.4rem→4rem · h3 1.5rem→1.9rem · corpo 1rem/1.6 · pequeno 0.875rem`.
Linhas de texto com no máximo ~65 caracteres.

## Espaço e grade

- Unidade 4px. Ritmo vertical de seção: `clamp(72px, 10vw, 136px)`.
- Container 1180px, margens laterais 20px (mobile) / 40px (desktop).
- Texto alinhado à esquerda em todo o site, hero incluído.

## Raio e bordas

- Botões: pílula (`999px`) — remete ao poste de barbeiro e se separa de todo o resto.
- Painéis e fotos: `4px`. Nada de cartões arredondados empilhados.
- Sem sombras, exceto nos botões flutuantes (precisam se descolar do conteúdo).

## Componentes

- **Faixa de rascunho**: 32px, fixa no topo, grafite com texto osso 13px.
- **Cabeçalho**: fixo abaixo da faixa, preto translúcido com blur após rolar.
- **Botão primário**: laranja, texto preto, pílula, altura mínima 48px.
- **Botão secundário**: contorno osso 1px, texto osso.
- **Abas de serviço**: `role="tablist"`, setas do teclado, rolagem horizontal no
  celular; a aba ativa ganha a navalha laranja embaixo.
- **Linha de serviço**: nome · linha pontilhada · preço, com duração e descrição
  abaixo — como o quadro de preços pendurado na parede.
- **Planos Don Club**: duas colunas (Basic em preto com borda, Week em laranja).
- **Equipe**: nomes em Kaushan Script, grandes, em lista com régua fina.
- **Flutuantes**: "Agendar" (laranja) + WhatsApp (círculo osso), canto inferior direito.

## Movimento

- Uma única entrada orquestrada no hero (slogan e navalha aparecem em sequência).
- Indicador da aba desliza ao trocar de categoria (resposta à ação).
- Tudo desligado com `prefers-reduced-motion: reduce`.
