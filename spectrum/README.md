# Spectrum Re-habilitar · site (rascunho)

Site de página única da Spectrum Re-habilitar (Centro de Contagem - MG).
Vite + React + TypeScript + Tailwind 4 + motion. Estático, sem backend, sem cookies, sem analytics.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

## O que falta para publicar de verdade (confirmar com a clínica)

> **1. Profissionais:** nome, título e **registro no conselho** (CREFITO, CRP, CRFa, CRN) de cada um.
> Na publicidade em saúde o registro deve aparecer junto do nome. Hoje a seção “Equipe” não aparece.
>
> **2. Convênios:** a lista está atual? Quais áreas cada convênio cobre? (O material de divulgação
> mostra também a **Aspemg**, que foi incluída; Postal Saúde, AMMP, Aberta Saúde e UsiSaúde vieram do briefing.)
>
> **3. WhatsApp:** confirmar o número **(31) 9 7158-2674** (link `wa.me/5531971582674`, 13 dígitos).
>
> **4. Logo:** a marca foi redesenhada em vetor (`public/logo-spectrum.svg`, `public/favicon.svg`)
> a partir das fotos e do material. Pedir à clínica o arquivo original em alta resolução para conferir cores e proporções.
>
> **5. Fotos:** as fotos do espaço vêm do perfil da clínica no Google (algumas feitas por fotógrafos
> parceiros do Google, como Maps360 Virtual e Visão 360 Empresas). Confirmar autorização de uso, ou
> trocar por fotos próprias. Fotos da equipe: só com autorização.
>
> **6. Domínio:** existe domínio próprio que possa apontar para o site novo?

## Editar o conteúdo

Tudo fica em `src/config.ts`. Campo vazio (`""` ou `[]`) não aparece na tela, sem deixar espaço vazio.

- **Desligar o rascunho:** `rascunho: false`. Isso remove a faixa e as metas `noindex`.
  Também é preciso apagar `public/robots.txt` (ou trocar por `Allow: /`), a linha `X-Robots-Tag` de
  `public/_headers` e o bloco `X-Robots-Tag` de `vercel.json`.
- **Ligar/desligar seções:** `secoes: { atendimento, clinica, convenios, profissionais, comoFunciona, duvidas, agendar, contato, ctaFinal }`.
- **Profissionais:** preencher `nome`, `titulo` e `registro` em `profissionais`. Só o que estiver preenchido aparece.
- **Fotos:** `fotoClinica` (arquivos em `public/fotos/`). Lista vazia esconde a galeria.
- **Convênios:** `convenios`. Lista vazia esconde a seção e o item do menu.
- **Horários do formulário:** `agenda` (blocos de 1 hora; `almoco: [12, 13]` exclui o almoço se precisar).
- **URL do site:** `siteUrl` (usada no canonical, og:url e og:image).

## Formulário “Solicitar agendamento”

Monta a mensagem no navegador e abre o WhatsApp da clínica. Não envia nada a servidor, não grava
nada. Bloqueia datas passadas e domingo; horários de 08:00 a 17:00 (sábado até 12:00).

## Deploy

`vercel.json` define os cabeçalhos (`X-Robots-Tag: noindex, nofollow`). Na Vercel: framework Vite,
pasta raiz `spectrum`, build `npm run build`, saída `dist`.
