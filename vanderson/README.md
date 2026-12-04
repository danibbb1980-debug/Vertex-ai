# Vanderson Lopes · Nutricionista (rascunho)

Site de página única para o nutricionista Vanderson Lopes (CRN-9 23008), Contagem - MG.
Vite + React + TypeScript + Tailwind + motion. Estático, sem backend, sem cookies, sem analytics.

## Antes de publicar (pendências)

> **1. Revisão do texto pelo próprio Vanderson.** A publicidade do nutricionista é responsabilidade dele perante o CRN-9 (Código de Ética, Resolução CFN nº 599/2018). Todo o texto precisa da aprovação dele.
>
> **2. Experiência profissional.** Hospital da Polícia Militar de MG (2019), postos de saúde da Pampulha (2018) e consultórios de nutrição clínica esportiva (2018) já estão em `src/config.ts`, mas escondidos. Para exibir: `exibirExperiencia: true`.
>
> **3. Testosterona e libido.** "Aumento da testo de forma natural", "Protocolo de otimização da testosterona" e "Tratamento para aumento da libido" ficaram de fora (promessa terapêutica). Perguntar se ele quer divulgar e com qual redação.
>
> **4. Fotos.** A foto do hero foi recortada de um story (fundo removido, resolução limitada). Pedir fotos em boa resolução e a autorização de uso de imagem. Original em `referencias/story-foto-original.png`; recorte em `brand/vanderson-fundo-transparente.png`.
>
> **5. Logo.** Recriado em SVG a partir de uma imagem recortada (`brand/monograma.svg`, `brand/logo-completo.svg`). Pedir o arquivo original do logo.
>
> **6. WhatsApp.** Confirmar o número (31) 99918-6286.
>
> **7. Domínio.** Existe domínio próprio para apontar para o site novo?

## Editar

- Todos os dados ficam em `src/config.ts`. Campo vazio (`''` ou `[]`) = o bloco some da página, sem deixar rastro.
- Perguntas frequentes: `src/faq.ts`.
- Ligar/desligar seções: `CONFIG.secoes` (`atendimento`, `avaliacoes`, `sobre`, `comoFunciona`, `contato`, `duvidas`, `agendar`, `ctaFinal`).
- Foto: `CONFIG.profissional.foto` (vazio = o hero mostra o logo completo no lugar).
- Desligar o rascunho: `CONFIG.rascunho = false` **e** remover `robots.txt` (`Disallow: /`), `public/_headers` e o cabeçalho `X-Robots-Tag` do `vercel.json`. Ajustar `CONFIG.siteUrl` se houver domínio.
- Logo: depois de editar `brand/monograma.svg`, rode `npm run logo` (gera favicon, imagem Open Graph e as curvas do nome) e atualize o monograma em `src/components/marca.tsx`.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ (com HTML pré-renderizado)
npm run preview
```

## Formulário de consulta

Monta uma mensagem e abre o WhatsApp do consultório (`wa.me`). Não envia nada a servidor, não grava em localStorage, não pede telefone nem dados de saúde. Os horários oferecidos vêm de `CONFIG.agenda` (seg-sex 08:00-19:00, sáb 08:00-14:00, domingo bloqueado) e são só preferência.
