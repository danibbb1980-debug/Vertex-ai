import { CONFIG } from "../config";
import { waLink } from "../lib/whatsapp";
import { Container, SectionTitle } from "./ui";
import { horariosAgrupados } from "./OndeQuando";

export function Contato() {
  const e = CONFIG.endereco;
  const abertos = horariosAgrupados().filter((g) => !g.fechado);
  const itens = [
    CONFIG.whatsapp && {
      t: "WhatsApp",
      v: CONFIG.whatsappExibicao,
      href: waLink(),
      sr: " (abre o WhatsApp em nova aba)",
    },
    CONFIG.instagram?.url && {
      t: "Instagram",
      v: CONFIG.instagram.usuario,
      href: CONFIG.instagram.url,
      sr: " (abre o Instagram em nova aba)",
    },
    CONFIG.email && { t: "E-mail", v: CONFIG.email, href: `mailto:${CONFIG.email}`, sr: "" },
    { t: "Endereço", v: `${e.rua}, ${e.bairro}, ${e.cidade} - ${e.uf}`, href: e.maps, sr: " (Como chegar, abre o Google Maps)" },
    abertos.length && { t: "Horários", v: abertos.map((g) => `${g.dias}, ${g.valor}`).join(" · ") + ". Sábado e domingo fechado." },
  ].filter(Boolean) as { t: string; v: string; href?: string; sr?: string }[];

  return (
    <section id="contato" aria-labelledby="titulo-contato" className="border-t border-line py-20 lg:py-28">
      <Container>
        <p className="label mb-5">Contato</p>
        <SectionTitle id="titulo-contato" lines={["Fale com a equipe."]} className="text-[clamp(2.3rem,3.6vw,3rem)] text-deep" />
        <dl className="mt-12 grid border-t border-deep sm:grid-cols-2 lg:grid-cols-4">
          {itens.filter((i) => i.t !== "Horários").map((i) => (
            <div key={i.t} className="border-b border-line py-6 sm:pr-8 lg:border-b-0">
              <dt className="text-[0.9rem] font-bold text-deep">{i.t}</dt>
              <dd className="mt-2 font-serif text-[1.35rem] leading-snug">
                {i.href ? (
                  <a href={i.href} target="_blank" rel="noopener noreferrer" className="link !text-ink hover:!text-deep">
                    {i.v}
                    {i.sr && <span className="sr-only">{i.sr}</span>}
                  </a>
                ) : (
                  i.v
                )}
              </dd>
            </div>
          ))}
          {abertos.length > 0 && (
            <div className="py-6 lg:border-b-0">
              <dt className="text-[0.9rem] font-bold text-deep">Horários</dt>
              <dd className="mt-2 font-serif text-[1.35rem] leading-snug">
                {abertos.map((g) => (
                  <span key={g.dias} className="block">
                    {g.dias}, {g.valor}
                  </span>
                ))}
                <span className="mt-1 block font-sans text-[0.92rem] text-ink-soft">{CONFIG.avisoHorarios}</span>
              </dd>
            </div>
          )}
        </dl>
      </Container>
    </section>
  );
}
