import { CONFIG } from "../config";
import { Container, SectionTitle } from "./ui";

/** Ondas do logo em fio, tom sobre tom: só textura */
export function WavesTexture({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 1200 400"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
    >
      {Array.from({ length: 7 }).map((_, i) => (
        <path
          key={i}
          d={`M-20 ${150 + i * 26} C 220 ${250 + i * 26}, 430 ${260 + i * 22}, 700 ${170 + i * 24} S 1080 ${70 + i * 30}, 1230 ${210 + i * 26}`}
          stroke="rgb(255 255 255 / 0.07)"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

export function Espaco() {
  const { titulo, texto } = CONFIG.espaco;
  if (!titulo && !texto) return null;
  const temFoto = Boolean(CONFIG.foto?.src);

  return (
    <section id="espaco" aria-labelledby="titulo-espaco" className="on-dark relative overflow-hidden bg-night py-24 text-white lg:py-36">
      <WavesTexture className="inset-x-0 bottom-0 h-[70%] w-full" />
      <Container className={`relative grid gap-12 ${temFoto ? "lg:grid-cols-2 lg:items-center" : "lg:grid-cols-12"}`}>
        <div className={temFoto ? "" : "lg:col-span-9"}>
          <p className="label mb-6 !text-espuma">O espaço</p>
          <SectionTitle
            id="titulo-espaco"
            lines={titulo.split(" de ").length === 2 ? [titulo.split(" de ")[0], "de " + titulo.split(" de ")[1] + "."] : [titulo]}
            className="text-[clamp(2.8rem,8vw,6.2rem)] leading-[0.98] text-white"
            waveColor="var(--color-espuma)"
          />
          {texto && (
            <p className="mt-10 max-w-[44ch] text-[1.15rem] leading-relaxed text-white/85 lg:ml-[18%] lg:text-[1.25rem]">
              {texto}
            </p>
          )}
        </div>
        {temFoto && (
          <img
            src={CONFIG.foto.src}
            alt={CONFIG.foto.alt}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-[20px] object-cover"
          />
        )}
      </Container>
    </section>
  );
}
