# Movimento Humano | Pilates e Fisioterapia — site (rascunho)

Página única estática para a clínica em Contagem - MG. Vite + React (via `preact/compat`) + TypeScript + Tailwind, HTML pré-renderizado no build. Sem backend, sem cookies, sem analytics.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ (HTML pré-renderizado, CSS embutido)
npm run preview  # serve o dist/
```

## Antes de publicar: o que falta confirmar com a clínica

> **1. Profissionais: nome, título e CREFITO.** Nenhum nome aparece hoje. Pela regra de publicidade do COFFITO/CREFITO, **o número do CREFITO deve aparecer junto do nome** em toda divulgação. Preencha `CONFIG.profissionais` (`nome`, `titulo`, `crefito`) só com dados confirmados.
>
> **2. Endereço: "3º andar" ou "sala 301"?** O Google Meu Negócio diz "3º andar"; o Instagram diz "639/301". O site usa "3º andar". Confirme e ajuste `CONFIG.endereco.complemento`.
>
> **3. Autorização das fotos.** As 5 fotos vieram do Google Meu Negócio (4 publicadas pela clínica, 1 por uma visitante: a da parede com a frase). Confirme a autorização de uso. A foto da sala de fisioterapia mostra, pequena na parede, a frase "Movimento cura!": "cura" não pode ser usado na publicidade; prefira trocar ou recortar essa foto.
>
> **4. Logo.** A logo foi redesenhada em vetor (`public/logo-movimento-humano.svg`, `logo-compacto.svg`, `marca.svg`, `favicon.svg`) a partir do recorte de média resolução. É uma proposta: valide com a clínica e **peça o arquivo original em alta resolução**.
>
> **5. Domínio próprio.** Existe domínio que possa apontar para o site novo? Ao trocar, atualize `CONFIG.siteUrl`.

## Como editar

Tudo fica em `src/config.ts`:

- **Contato e endereço:** `whatsapp`, `whatsappExibicao`, `instagram`, `email` (vazio = não aparece), `endereco`.
- **Horários:** `horarios` (0 = domingo … 6 = sábado; dia ausente = fechado), `intervalo` (ex.: almoço; `null` = sem intervalo). Os horários do formulário são gerados daqui, em blocos de 1 hora.
- **Fotos:** `fotos.hero`, `fotos.pilates`, `fotos.fisioterapia`, `fotos.clinica`, `fotos.clinica2`. `src: ""` esconde a foto e o layout se reorganiza. Cada foto precisa de `-480.webp`, `-828.webp` e `-1170.webp` em `public/fotos/`.
- **Seções:** `secoes` liga/desliga Atendimento, A clínica, Como funciona, Dúvidas, Agendar, Contato e CTA final.
- **Formulário:** `atendimentos`, `agendamento.exigirAtendimento`, `agendamento.aviso`.

Campo vazio nunca deixa rastro na tela (sem placeholder, vírgula solta ou linha vazia).

## Desligar o modo rascunho

1. `CONFIG.rascunho = false` (remove a faixa e troca as metas para `index, follow`).
2. `public/robots.txt`: troque `Disallow: /` por `Allow: /`.
3. Remova o `X-Robots-Tag` de `public/_headers` e de `vercel.json`.
4. Remova o `noindex` de `public/privacidade.html` e `public/404.html`.

## Logo

`scripts/logo.py` gera os SVGs da logo (texto convertido em curvas a partir da Lexend Exa) — rode `python3 scripts/logo.py` depois de `npm install` se quiser ajustar.
