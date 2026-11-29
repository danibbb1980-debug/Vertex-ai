# Site Dr. Pedro Faria (rascunho)

Fisioterapeuta · CREFITO 396958-F · Poços de Caldas - MG.
Vite + React + TypeScript + Tailwind 4 + motion. Site estático, sem backend, sem cookies, sem analytics.
O HTML é pré-renderizado no build (`prerender.mjs`) e o CSS vai inline.

## ⚠ Pendências antes de publicar de verdade

1. **Endereço do consultório e link do Google Maps.** Preencha `endereco` e `mapsUrl` em `src/config.ts`; a seção Contato passa a mostrar o endereço e "Como chegar". Hoje o site diz que o local é combinado pelo WhatsApp.
2. **Autorização das fotos.** As duas fotos (`public/fotos/`) foram recortadas de capturas do Instagram dele (perfil e post "Quem sou eu?"), a pedido. Antes de publicar, confirmar com o Dr. Pedro que ele autoriza o uso, e de preferência pedir fotos originais em alta resolução. A foto de jaleco é de janeiro de 2024.
3. **Confirmar o número de WhatsApp** (35) 99904-9989.
4. **Arquivo original da marca em alta resolução** (o banner com o joelho só existe como captura de tela).
5. **Serviços e aparelhos.** Confirmar o que ele quer divulgar (os posts citam laser e ILIB; o site NÃO cita) conforme as normas do COFFITO/CREFITO.

## Editar conteúdo

Tudo fica em `src/config.ts`. Campo vazio (`''` ou lista vazia) = o bloco não aparece.

- `secoes`: liga/desliga cada seção (`atuacao`, `sobre`, `atendimento`, `comoFunciona`, `agendar`, `duvidas`, `contato`, `ctaFinal`).
- `profissional.foto` / `fotoPequena` (hero) e `profissional.fotoSobre` (seção Sobre): coloque fotos autorizadas em `public/fotos/` e aponte aqui. Vazio = só tipografia.
- `horarios`: alimentam a seção Contato, o JSON-LD e os horários do formulário (blocos de 1 h que terminam até o fechamento).
- `faq`, `areas`, `atendimentos`: textos das seções e do select do formulário.

## Desligar o rascunho

1. `rascunho: false` em `src/config.ts` (remove a faixa e troca a meta robots para `index, follow`).
2. Apague `public/robots.txt` (ou troque por `Allow: /`), a regra `X-Robots-Tag` em `public/_headers` e em `vercel.json`, e a meta `robots` de `public/privacidade.html` e `public/404.html`.
3. Ajuste `siteUrl` para o domínio definitivo.

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ (tsc + vite + pré-render)
npm run preview  # serve dist/
```

Deploy na Vercel: projeto `pedrofaria-rascunho`, Root Directory `pedro-faria`, framework Vite (ver `vercel.json`).

## Fontes

Newsreader (títulos, serifada de leitura próxima ao banner) + Hanken Grotesk (texto), auto-hospedadas em `public/fonts/`,
recortadas para o alfabeto latino/português; a Newsreader foi fixada em `opsz 36` e pesos 300 a 500 para ficar leve.
