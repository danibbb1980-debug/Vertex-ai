/** HTML da página /projetos/, gerado no build (scripts/prerender.mjs). O comportamento fica em main.ts. */
import { CAPA_ALTURA, CAPA_LARGURA, projetos, type Projeto } from '../projects'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const num = (i: number) => String(i + 1).padStart(2, '0')

export const tagsHtml = (p: Projeto) => p.etiquetas.map((t) => `<li>${esc(t)}</li>`).join('')

function carta(p: Projeto, i: number) {
  const pos = i === 0 ? '0' : i === 1 ? '1' : i === 2 ? '2' : 'fundo'
  const ativa = i === 0
  return `<li class="pj-carta" data-i="${i}" data-pos="${pos}"${ativa ? '' : ' aria-hidden="true" inert'}>
  <button class="pj-carta__btn" type="button" aria-label="Abrir ${esc(p.nome)} ao vivo"${ativa ? '' : ' tabindex="-1"'}>
    <img src="${esc(p.capa)}" width="${CAPA_LARGURA}" height="${CAPA_ALTURA}" alt="Prévia do site ${esc(p.nome)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false" />
  </button>
</li>`
}

export function renderProjetos() {
  const p0 = projetos[0]
  const total = String(projetos.length).padStart(2, '0')
  return `
<section class="pj-intro container" aria-labelledby="pj-titulo">
  <h1 id="pj-titulo" class="pj-titulo">Projetos <em>no ar</em></h1>
  <p class="pj-apoio">Toque em um projeto e navegue pelo site de verdade, sem sair daqui.</p>
</section>

<section class="pj-baralho container" aria-roledescription="carrossel" aria-label="Projetos" tabindex="0">
  <p class="sr-only" aria-live="polite" id="pj-anuncio">Projeto 1 de ${projetos.length}: ${esc(p0.nome)}</p>
  <ol class="pj-cartas" role="presentation">
    ${projetos.map(carta).join('\n')}
  </ol>

  <div class="pj-ao-vivo">
    <svg class="pj-seta" viewBox="0 0 90 70" aria-hidden="true" focusable="false">
      <path class="pj-seta__linha" d="M8 62 C 22 60, 40 52, 50 38 S 62 14, 70 8" pathLength="1" />
      <path class="pj-seta__ponta" d="M58 9 L71 7 L69 20" pathLength="1" />
    </svg>
    <button class="pj-ver" type="button">
      <span class="pj-ver__circulo" aria-hidden="true"><span class="pj-ver__ponto"></span></span>
      <span>Toque pra ver</span>
    </button>
    <span class="rotulo pj-ao-vivo__legenda">Site ao vivo</span>
  </div>

  <div class="pj-info">
    <div class="pj-nav">
      <button class="pj-nav__btn" type="button" data-dir="-1" aria-label="Projeto anterior">
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg>
      </button>
      <p class="pj-contador rotulo" aria-hidden="true"><span class="pj-contador__atual">01</span> / ${total}</p>
      <button class="pj-nav__btn" type="button" data-dir="1" aria-label="Próximo projeto">
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg>
      </button>
    </div>
    <h2 class="pj-nome">${esc(p0.nome)}</h2>
    <p class="pj-desc">${esc(p0.descricao)}</p>
    <ul class="pj-tags" aria-label="Etiquetas">${tagsHtml(p0)}</ul>
  </div>
</section>

<section class="pj-cta container" aria-labelledby="pj-cta-titulo">
  <h2 id="pj-cta-titulo" class="pj-cta__titulo">Quer ver o seu?</h2>
  <p class="pj-cta__texto">Peça um rascunho do seu site. Você vê funcionando no celular antes de decidir.</p>
  <a class="botao botao--primario" href="/#rascunho">Peça um rascunho
    <svg class="botao__seta" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 10h11M11 5.5 15.5 10 11 14.5" /></svg>
  </a>
</section>

<dialog class="pj-folha" aria-labelledby="pj-folha-titulo">
  <div class="pj-folha__topo">
    <p id="pj-folha-titulo" class="pj-folha__titulo"><span class="pj-folha__num rotulo">${num(0)}</span> <span class="pj-folha__nome">${esc(p0.nome)}</span></p>
    <button class="pj-fechar" type="button" aria-label="Fechar">
      <span></span><span></span>
    </button>
  </div>
  <div class="pj-seg" role="group" aria-label="Páginas do projeto" hidden></div>
  <div class="pj-folha__corpo">
    <div class="pj-celular">
      <div class="pj-barra">
        <svg class="pj-barra__cadeado" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" /></svg>
        <input class="pj-barra__url" type="text" readonly aria-label="Endereço do site" value="" tabindex="-1" />
        <button class="pj-barra__recarregar" type="button" aria-label="Recarregar o site">
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M15.5 10a5.5 5.5 0 1 1-1.6-3.9M15.5 4v3h-3" /></svg>
        </button>
      </div>
      <div class="pj-tela">
        <div class="pj-carregando" hidden>
          <p class="rotulo">Abrindo o site</p>
          <span class="pj-carregando__linha"></span>
        </div>
        <div class="pj-alternativa" hidden>
          <p>Este site abre melhor em uma nova aba</p>
          <a class="botao botao--primario botao--compacto pj-alternativa__link" href="#" target="_blank" rel="noopener noreferrer">Abrir site</a>
        </div>
      </div>
    </div>
    <div class="pj-folha__info">
      <p class="rotulo pj-folha__contador"></p>
      <h2 class="pj-folha__info-nome"></h2>
      <p class="pj-folha__desc"></p>
      <ul class="pj-tags pj-folha__tags" aria-label="Etiquetas"></ul>
      <a class="link-secundario pj-folha__nova-aba" href="#" target="_blank" rel="noopener noreferrer">Abrir em uma nova aba</a>
    </div>
  </div>
  <p class="pj-folha__dica rotulo" aria-hidden="true">Role pra explorar</p>
</dialog>`
}
