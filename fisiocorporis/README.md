# Fisiocorporis: site (rascunho)

Site de página única da Fisiocorporis, clínica de fisioterapia no Bairro Glória, em Contagem - MG.
Vite + React + TypeScript + Tailwind + motion. Estático, sem backend, sem cookies, sem analytics.

## ⚠️ O que falta confirmar antes de publicar

1. **Nome oficial:** "Fisiocorporis" ou "Centro de Fisioterapia Eldorado" (nome do perfil no Google/Instagram)? "Eldorado" é nome antigo, da unidade ou do bairro?
2. **WhatsApp:** o número (31) 3352-3231 é fixo. Confirmar que ele responde no WhatsApp (todos os botões usam esse número).
3. **Profissionais:** nomes, títulos e número do CREFITO. Pela publicidade de fisioterapia, o CREFITO deve aparecer junto do nome. Hoje a seção de equipe fica oculta.
4. **Horários:** segunda a sexta, 7h às 11h e 14h às 18h (os materiais da clínica diferem entre si).
5. **Endereço:** "Rua da França, 333" ou "Rua França, 333"? Falta também o **CEP** (e complemento, se houver).
6. **Logo original em alta resolução.** A logo do site foi redesenhada em vetor (`public/logo-simbolo.svg`) a partir de um recorte de média resolução; comparar com o arquivo original.
7. **Fotos:** as seis fotos dos ambientes vieram de capturas de tela do Instagram da clínica (recortadas, sem pessoas). Confirmar autorização de uso e, se possível, enviar os arquivos originais.
8. **Domínio:** existe domínio próprio que deva apontar para o site novo?

## Editar o conteúdo

Tudo fica em `src/config.ts`. Campo vazio (`''`, `[]` ou `null`) não aparece na tela: o componente some e o layout se reorganiza.

- Profissionais: preencha `profissionais` com `nome`, `titulo`, `crefito` e `foto`. Sem `nome`, a seção não aparece. Sem `crefito`, o registro não é exibido.
- Fotos: `fotoHero` (topo), `fotoClinica` (destaque da seção "A clínica") e `fotosClinica` (galeria). Cada foto precisa de dois arquivos em `public/fotos/`: `nome-480.webp` e `nome-960.webp`. Os originais recortados estão em `referencias/`.
- `email`, `endereco.cep` e `endereco.complemento` estão vazios e por isso não aparecem.
- Horários: `agenda.dias` (0 = domingo) e `agenda.periodos`. O formulário gera blocos de 1 hora a partir deles, sem o intervalo e sem o horário de fechamento.

## Ligar e desligar seções

`CONFIG.secoes`: `atendimento`, `clinica`, `profissionais`, `comoFunciona`, `duvidas`, `agendar`, `contato`, `ctaFinal`.

## Sair do modo rascunho

1. `CONFIG.rascunho = false` (remove a faixa "Rascunho para avaliação").
2. Remover o `noindex`: metas `robots`/`googlebot` em `index.html`, `public/privacidade.html` e `public/404.html`; `public/robots.txt` (trocar `Disallow: /` por `Allow: /`); `public/_headers`; e o cabeçalho `X-Robots-Tag` em `vercel.json`.
3. Atualizar `CONFIG.siteUrl` e as URLs absolutas de `index.html` (canonical, og:url, og:image, JSON-LD) para o domínio final.

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run preview  # serve dist/
```

## Formulário de agendamento

Não envia nada a servidor nenhum e não grava dados no navegador. Ele só monta a mensagem e abre `wa.me` em nova aba. A explicação para o visitante está em `public/privacidade.html`.
