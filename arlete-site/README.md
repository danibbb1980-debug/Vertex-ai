# Site Arlete Costa Barbosa · Advogada (rascunho)

Site de página única para a advogada Arlete Costa Barbosa (OAB/MG 50.587), em Contagem - MG.
Vite + React + TypeScript + Tailwind. Estático, sem backend, sem cookies, sem analytics.

## Antes de publicar de verdade (pendências com a Dra. Arlete)

> **1. Revisão do texto pela própria advogada.** A publicidade é responsabilidade dela perante a OAB
> (Estatuto, Código de Ética e Provimento 205/2021). Todo o texto deve ser lido e aprovado por ela.
>
> **2. Tempo de atuação.** "Advogada desde 1986" consta no material dela, mas está fora do site.
> Perguntar se quer divulgar e com qual redação.
>
> **3. Fotos.** As três fotos foram recortadas de prints de publicações do Instagram (baixa resolução e
> compressão). Pedir os arquivos originais em boa resolução e a autorização de uso de imagem.
>
> **4. WhatsApp.** Confirmar o número (31) 99270-3940.
>
> **5. Logo.** Foi redesenhado em vetor a partir de uma imagem de post (`referencias/`). Confirmar com ela
> ou pedir o arquivo original.
>
> **6. Domínio.** Verificar se existe domínio próprio para apontar para o site novo.

## Editar o conteúdo

Tudo fica em `src/config.ts`:

- `profissional`, `whatsapp`, `instagram`, `endereco`, `horarios`, `areas`, `etapas`, `faq`, `temas`.
- `fotos.hero`, `fotos.sobre`, `fotos.ondeQuando`: troque por `null` para ocultar uma foto; o layout se reorganiza sem deixar espaço vazio.
- `email`: vazio = não aparece.
- `secoes`: `true`/`false` liga ou desliga cada seção (e o link do menu).
- `rascunho`: `false` remove a faixa "Rascunho para avaliação".
- `siteUrl`: URL pública usada no canonical, og:url e og:image.

Para tirar o site do modo rascunho e permitir indexação, além de `rascunho: false`, remova o `noindex`
de `index.html`, `public/robots.txt`, `public/_headers`, `vercel.json` e das páginas em `public/`.

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run preview  # serve dist/ em http://localhost:4173
```

Logo: `python3 scripts/make_logo.py referencias` regera os SVGs do logo e `src/emblem.ts` (requer `pip install fonttools`).

## Formulário "Solicitar conversa"

Não envia nada a servidor: monta a mensagem e abre `wa.me` com o texto. Pede só nome, tema (opcional),
data e horário preferidos (opcionais). Fins de semana e datas passadas são bloqueados; horários de
09:00 a 16:00 em blocos de 1 hora (`horarios.agenda`).
