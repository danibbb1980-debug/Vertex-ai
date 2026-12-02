import { CONFIG } from "../config";
import { LinhasFluidas, TituloSecao } from "./Movimento";

export function Sobre() {
  const p = CONFIG.profissional;
  if (!p.nome) return null;
  const temFoto = !!CONFIG.foto.sobre;
  return (
    <section id="sobre" aria-labelledby="t-sobre" className="on-dark relative overflow-hidden bg-musgo-2 py-20 text-areia md:py-28">
      <LinhasFluidas cor="#2C4637" />
      <div className={`wrap relative grid items-center gap-12 ${temFoto ? "lg:grid-cols-12 lg:gap-16" : ""}`}>
        {temFoto && (
          <figure className="lg:col-span-5">
            <img
              src={CONFIG.foto.sobre}
              alt={CONFIG.foto.sobreAlt}
              width={900}
              height={896}
              loading="lazy"
              decoding="async"
              className="aspect-[900/896] w-full rounded-[18px] object-cover"
            />
          </figure>
        )}
        <div className={temFoto ? "lg:col-span-7" : "max-w-3xl"}>
          <p className="rotulo mb-5 !text-areia">Sobre</p>
          <TituloSecao id="t-sobre" claro>{p.nome}</TituloSecao>
          <p className="mt-6 text-[1.1rem] font-semibold text-marfim">
            {[p.titulo, p.crefito].filter(Boolean).join(", ")}
          </p>
          {CONFIG.sobre && (
            <p className="mt-6 max-w-[36rem] font-display text-[clamp(1.4rem,2.6vw,1.9rem)] leading-[1.3] text-marfim">
              {CONFIG.sobre}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
