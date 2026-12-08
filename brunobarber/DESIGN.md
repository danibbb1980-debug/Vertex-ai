# Bruno Barber — DESIGN.md

Direção: barber shop clássica americana vista pela barbearia real do Bruno — parede preta, tijolo cinza,
azulejo branco, poste vermelho/azul e a faixa vermelha do logo. Nada de "template escuro com acento neon":
o preto aqui é o preto do salão e o branco é o do azulejo.

## Cores (extraídas do logo)
| Token | Hex | Função |
|---|---|---|
| `--carvao` | `#241E20` | fundo do logo; fundo das seções escuras (hero, serviços, rodapé) |
| `--preto` | `#000000` | texto sobre claro, bordas fortes |
| `--azulejo` | `#FFFFFF` | fundo das seções claras, texto sobre escuro |
| `--rejunte` | `#E6E3E1` | linhas do azulejo, divisórias em claro |
| `--faixa` | `#901818` | vermelho da faixa: faixas, botões secundários, destaques (AA com branco: 8.6:1) |
| `--poste` | `#EC1824` | vermelho vivo do poste: só nas listras do poste |
| `--azul` | `#2848A0` | azul do poste: listras e link de foco/hover em claro (AA com branco: 7.4:1) |
| `--whats` | `#1F7A4D` | só no botão flutuante do WhatsApp (AA com branco) |

Sem gradientes decorativos. Único "gradiente" é a listra do poste (repeating-linear-gradient com paradas duras).

## Tipografia
- Letreiro (títulos): **Alfa Slab One** — slab pesada de placa pintada. Só em títulos, nunca em parágrafo.
- Rótulos e tabela: **Oswald** 500/600 — condensada, caixa alta só em botões e na tabela de horários.
- Corpo: **Manrope** 400/600, 17px, line-height 1.6, medida máx. 62ch.
- Escala (1.25): 14 / 17 / 21 / 27 / 34 / 42 / clamp(48→88) para o H1.

## Espaçamento e forma
- Base 8px: 8, 16, 24, 32, 48, 72, 112.
- Seções: 72px (mobile) / 112px (desktop) de respiro vertical. Container 1120px.
- Raio: 0 em placas, faixas e fotos (são impressos/molduras); 999px só no botão flutuante.
- Bordas: 2px pretas ou brancas, como moldura de quadro.

## Componentes
- **Faixa**: título dentro da faixa vermelha inclinada −4°, como a do logo. Usada nos títulos de seção.
- **Poste**: barra vertical com listras vermelho/branco/azul girando devagar (CSS). Único movimento contínuo
  da página; para com `prefers-reduced-motion`.
- **Tabela de serviços**: placa preta com nome em slab, linha pontilhada e "Agendar" que abre o WhatsApp
  com o serviço já escrito.
- **Separador**: tesoura + navalha desenhadas em traço fino (SVG inline, stroke 1.5).
- **Fotos**: moldura preta de 2px com legenda em Oswald, como os quadros da parede.
- **Botão primário**: fundo branco/texto preto sobre escuro; fundo preto/texto branco sobre claro.
  Altura mínima 48px. Foco: contorno azul 3px com offset.

## Movimento
Uma entrada orquestrada no hero (logo e título sobem 12px com fade, 600ms) e o poste girando.
Hover só em links/botões. Tudo desligado com `prefers-reduced-motion: reduce`.
