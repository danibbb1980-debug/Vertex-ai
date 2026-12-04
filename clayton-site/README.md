# Site Clayton Cardoso, advogado (rascunho)

Família e Sucessões Advocacia, Contagem - MG. Vite + React + TypeScript + Tailwind 4 + motion. Site estático, sem backend, sem cookies, sem analytics.

## ⚠️ O que falta antes de publicar de verdade

1. **Revisão do texto final pelo próprio Dr. Clayton.** A publicidade da advocacia é responsabilidade dele perante a OAB (Estatuto, Código de Ética e Provimento 205/2021). Ele deve ler e aprovar cada frase.
2. **Pós-graduação:** pedir a instituição e o ano. Hoje ela NÃO aparece no site. Depois da confirmação, preencher `profissional.posGraduacao` em `src/config.ts` (ex.: `"Pós-graduação em Direito Civil e Processual Civil"`).
3. **Direito do Trabalho:** o perfil do Instagram cita "trabalhista". Confirmar se faz parte do escritório e se ele quer divulgar. Hoje NÃO aparece.
4. **Fotos:** confirmar que ele autoriza o uso das fotos e **pedir as fotos originais em alta resolução** (as atuais vieram de capturas de tela e foram exibidas em tamanho reduzido para não perder nitidez).
5. **WhatsApp:** confirmar o número (31) 97508-8900 (veio com um 0 na frente, que foi removido).
6. **Domínio:** existe domínio próprio que possa apontar para o site novo? Se sim, atualizar `siteUrl` no config.

## Como editar

Tudo fica em `src/config.ts`:

- **Dados:** nome, OAB, WhatsApp, endereço, horários, áreas, etapas, dúvidas.
- **Campo vazio = não aparece.** Ex.: `email: ''` esconde o e-mail; `fotos.sobre.base: ''` remove a foto e o layout se reorganiza.
- **Ligar/desligar seções:** `secoes: { atuacao, sobre, comoFunciona, ondeQuando, duvidas, agendar, contato, ctaFinal }`.
- **Formulário:** `agenda` define os horários de início por dia da semana (1 = segunda … 5 = sexta); `atendimentos` define os temas.

### Desligar o modo rascunho

1. `rascunho: false` em `src/config.ts` (remove a faixa e troca as metas para `index, follow`).
2. Apagar `public/robots.txt` (ou trocar `Disallow: /` por `Allow: /`).
3. Remover o `X-Robots-Tag` de `public/_headers` e de `vercel.json`.
4. Ajustar `siteUrl` para o domínio final e publicar de novo.

## Comandos

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera dist/
npm run images    # regera WebP/AVIF, Open Graph e ícones a partir de ./referencias
```

## Imagens

Originais em `./referencias/` (logo refeito em SVG/PNG, três fotos e os prints enviados). `scripts/imagens.py` gera as versões otimizadas em `public/img` e `public/brand` (nunca amplia além do tamanho original).
