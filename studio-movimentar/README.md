# Studio Movimentar — site (rascunho)

Site de página única em Vite + React + TypeScript + Tailwind + motion. Estático, sem backend, sem cookies e sem analytics.

## Antes de publicar de verdade (EM DESTAQUE)

> **Faltam estes dados. Sem eles, os blocos correspondentes simplesmente não aparecem no site.**
>
> 1. **Nome(s) dos profissionais, CREFITO (fisioterapia) e CONFEF/CREF (Pilates e treinamento funcional) e formação.** Pilates e treinamento funcional exigem profissional habilitado; o registro precisa ser informado para ser exibido.
> 2. **O que é "Laser" no material da marca** (laserterapia ou estética?) e se pode ser divulgado. Hoje não está listado.
> 3. **Quem executa as massagens, o spa dos pés e a esfoliação dos pés.**
> 4. **Confirmar o WhatsApp (31) 99145-8700** (o número foi enviado sem o 9 inicial; o material da marca mostra 99145-8700).
> 5. **Logo original em alta resolução** (vetor ou PNG grande). A versão atual foi vetorizada a partir de um print de celular.
> 6. **Fotos autorizadas do espaço** (sem pacientes e sem banco de imagens).
> 7. **Domínio próprio**, se existir, para apontar para o site novo.

## Editar o conteúdo

Tudo fica em `src/config.ts`:

- `whatsapp`, `endereco`, `horarios`, `instagram`, `email` (vazio = não aparece).
- `atendimentos` (grupos e itens), `atendimentoInicial`, `etapas`, `faq`.
- `foto: { src, alt }` — coloque a imagem em `public/` e preencha `src` (ex.: `"/espaco.webp"`). Vazio = a seção "O espaço" mostra só o texto.
- `profissionais` — lista de `{ nome, registro, formacao }`. Vazio = nada aparece.
- `agenda` — blocos de 1 hora do formulário (`inicio`, `ultimoInicio`, `almoco`).
- `agendamento.opcoes` — opções do campo "Atendimento desejado".

## Ligar e desligar seções

`CONFIG.secoes` em `src/config.ts`: `atendimento`, `espaco`, `ondeQuando`, `comoFunciona`, `duvidas`, `contato`, `agendar`, `ctaFinal`.

## Sair do modo rascunho

1. `CONFIG.rascunho = false` (remove a faixa).
2. Remover o `noindex` em: `index.html` (metas `robots` e `googlebot`), `public/privacidade.html`, `public/404.html`, `public/robots.txt` (trocar por `Allow: /`), `public/_headers` e `vercel.json` (`X-Robots-Tag`).
3. Atualizar `CONFIG.siteUrl` para o domínio definitivo.

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run preview  # serve dist/
```

## Logo

`marca/` guarda a logo refeita em vetor a partir da referência (`referencias/logo-movimentar-referencia.png`): versão colorida, versão branca para fundo escuro, só o símbolo, e PNGs transparentes de 1600 px. As formas foram vetorizadas do original (sem redesenho) e as cores foram amostradas da própria logo.
