# Clínica Atlética — site (rascunho)

Ortopedia · Reabilitação · Esporte — São João da Boa Vista - SP.
Vite + React + TypeScript + Tailwind + motion. Site estático, sem backend, sem cookies, sem analytics.

## ⚠️ Conferir antes de publicar

1. **Título do Dr. Tiago Matiello Zogbi conforme o RQE 77.642.** Hoje o site diz apenas "Médico". Confirmar a especialidade registrada no RQE antes de usar qualquer título (ex.: "ortopedista e traumatologista").
2. **Grafia da rua: "Ciaco" ou "Ciacco".** O Google Meu Negócio diz "R. Cláudio Ciaco"; o material da clínica diz "Ciacco". O site usa **Ciaco** (`src/config.ts` → `endereco.rua` e `public/privacidade.html`).
3. **Fotos originais sem texto e autorização de uso.** As 5 fotos do espaço foram recortadas de capturas do Instagram da própria clínica (originais em `referencias/fotos/`). Pedir os arquivos originais em alta resolução e a autorização por escrito.
4. **Quais profissionais da estrutura atendem pacientes.** A lista (fisioterapia, terapia ocupacional, psicologia, nutrição, fonoaudiologia, quiropraxia, terapias integrativas, Pilates e Yoga, consultoria esportiva, preparação física) está em `CONFIG.areasDaEstrutura` com `confirmado: false` e **não aparece**. Marque `confirmado: true` só nas confirmadas.
5. **Seção "Para profissionais":** confirmar se haverá ou não informação de preço (hoje não há nenhuma).
6. **Conferência com a Resolução CFM 2.336/2023** (publicidade médica) e com as regras do COFFITO/CREFITO para fisioterapia. O site não usa depoimentos, avaliações do Google, antes e depois, preços, promessas ou superlativos.

## Editar o conteúdo

Tudo fica em `src/config.ts`: contatos, endereço, horários, médico, áreas, fotos e mensagens do WhatsApp. Campo vazio = o bloco some e o layout se reorganiza.

- **Ligar/desligar seções:** `CONFIG.secoes` (`atuacao`, `medico`, `clinica`, `comoFunciona`, `duvidas`, `profissionais`, `agendar`, `contato`, `ctaFinal`).
- **Foto autorizada do médico:** coloque o arquivo em `public/img/` e preencha `CONFIG.profissional.foto` (ex.: `'/img/dr-tiago.webp'`).
- **Fotos do espaço:** `CONFIG.fotos` (formato WebP, uma versão de 640 px e uma maior).
- **Horários do formulário:** gerados a partir de `CONFIG.horarios` (blocos de 1 hora até o fechamento; `almoco` opcional por dia).
- **Desligar o rascunho:** `CONFIG.rascunho = false` **e** retirar o noindex em três lugares: metas `robots`/`googlebot` em `index.html`, `public/robots.txt`, `public/_headers` e o `X-Robots-Tag` em `vercel.json`.
- **Domínio definitivo:** atualizar `CONFIG.siteUrl` (canonical, og:url, og:image e JSON-LD usam esse valor).

## Marca

`src/components/Brand.tsx` traz a marca "A" redesenhada em vetor a partir do arquivo original (barra diagonal + triângulo recortado, 99% de sobreposição com a referência) e o logotipo ATLÉTICA, em que os dois "A" são a própria marca. Arquivos avulsos: `public/logo-atletica.svg` e `public/favicon.svg`.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run preview  # serve dist/
```
