import { CONFIG } from '../config'
import { WaButton } from '../components/ui'

export function Hero() {
  const f = CONFIG.fotos.fachada
  return (
    <section id="topo" className="hero" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        {f ? (
          <div className="hero__photo">
            <img
              src={f.src}
              srcSet={`${f.src640} 640w, ${f.src} 1170w`}
              sizes="(min-width: 900px) 64vw, 100vw"
              width={f.largura}
              height={f.altura}
              alt=""
              fetchPriority="high"
              decoding="async"
              style={{ objectPosition: f.posicao }}
            />
          </div>
        ) : (
          <div className="hero__photo hero__photo--grid cobogo" />
        )}
        <div className="hero__bar" />
      </div>

      <div className="wrap hero__content">
        <p className="label hero__eyebrow">São João da Boa Vista - SP</p>
        <h1 id="hero-title" className="hero__title">
          <span className="mask-line">
            <span>Clínica</span>
          </span>
          <span className="mask-line">
            <span>Atlética</span>
          </span>
        </h1>
        <p className="hero__desc">{CONFIG.marca.descritor}</p>
        <p className="hero__sub">Ortopedia, reabilitação e esporte em um só lugar. Peça o seu horário pelo WhatsApp.</p>
        <div className="hero__actions">
          <WaButton />
          {CONFIG.secoes.clinica && (
            <a href="#clinica" className="btn btn--line">
              <span>Conhecer a clínica</span>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
