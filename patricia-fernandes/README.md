# Fisioclínica Patrícia Fernandes · site (rascunho)

Site de página única em Vite + React + TypeScript + Tailwind + motion. Estático, sem backend, sem cookies e sem analytics.

## Antes de publicar: o que falta confirmar com a Patrícia

> **1. Nome completo, título e CREFITO.** Pela regra de publicidade do conselho, o número do CREFITO precisa aparecer junto do nome da profissional. Preencha `profissional.crefito` (e `titulo`, se ela quiser "Dra.") em `src/config.ts`. Enquanto esses campos estiverem vazios, o site não mostra título nem registro.
>
> **2. "Fisioterapia Especializada".** O logo original diz "Fisioterapia Especializada" e o perfil diz "Especializado em Coluna". O título de especialista exige registro no COFFITO. Confirme se ela tem esse registro e como quer nomear isso. Até lá, o texto do site não usa "especialista", "especializada" nem "especialidade", e a versão da logo usada no site traz "FISIOCLÍNICA" no lugar.
>
> **3. Fotos.** A foto dela (com a bola de Pilates) foi enviada para uso neste rascunho. Confirme a autorização de uso no site. Se ela tiver fotos autorizadas da clínica, elas podem entrar depois.
>
> **4. Logo original em alta resolução.** A logo foi redesenhada em vetor a partir de um recorte de story (`public/marca/`). Peça o arquivo original para conferir proporções e cores.
>
> **5. Dias e horários de atendimento.** Hoje o site só diz "Atendimento somente com hora marcada".
>
> **6. Domínio.** A bio do Instagram aponta para `clinicapatriciafernandes.com.br/bio`. Pergunte se o domínio é dela e se pode apontar para este site.

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ já com o HTML pré-renderizado
npm run preview  # serve dist/ em http://localhost:4173
npm run assets   # regenera logo, favicons, imagem OG e fotos (scripts/gerar-assets.mjs)
```

## Editar o conteúdo

Tudo fica em `src/config.ts`. Regra do projeto: **campo vazio não aparece**. Não há placeholder em lugar nenhum.

- `profissional.titulo` / `profissional.crefito`: vazios = nada aparece. Preenchidos = aparecem junto do nome.
- `fotoProfissional`: prefixo dos arquivos em `public/fotos/` (`-480`/`-760`, `.avif`/`.webp`). Vazio = a foto some da seção "A clínica".
- `horarios`: lista de dias e horas. Vazio = só o aviso de hora marcada.
- `email`: vazio = não aparece.
- `atendimentos`, `avaliacao`, `etapas`, `duvidas`: textos das seções.
- `agendamento.opcoes` e `agendamento.periodos`: opções do formulário "Solicitar agendamento".

### Ligar e desligar seções

`CONFIG.secoes` tem `true`/`false` para atendimento, clinica, comoFunciona, duvidas, contato, agendar e ctaFinal. O link do menu some junto.

### Desligar o modo rascunho (quando for publicar de verdade)

1. `CONFIG.rascunho = false` (tira a faixa e troca as metas para `index, follow`).
2. `public/robots.txt`: trocar `Disallow: /` por `Allow: /`.
3. Remover o `X-Robots-Tag` de `public/_headers` e de `vercel.json`.
4. Remover a meta `noindex` e a faixa de `public/privacidade.html` e `public/404.html`.
5. Ajustar `CONFIG.siteUrl` para o domínio final.

## Formulário de agendamento

Não envia nada a servidor nem guarda dados. Ele monta uma mensagem e abre `https://wa.me/5519992936076?text=...` em nova aba. A clínica confirma dia e horário pelo WhatsApp. A página `privacidade.html` explica isso.

## Marca

- `public/marca/logo-patricia-fernandes.svg|png`: redesenho fiel ao logo original (com "Fisioterapia Especializada").
- `public/marca/logo-fisioclinica.svg|png` e `-claro.svg`: versão usada no site.
- `public/marca/simbolo.svg` e `public/favicon.svg`: só o símbolo.
