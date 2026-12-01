import { CONFIG, type Faixa } from "../config";

const NOMES = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const min = (h: string) => {
  const [a, b] = h.split(":").map(Number);
  return a * 60 + b;
};
const hh = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const curto = (h: string) => {
  const [a, b] = h.split(":");
  return b === "00" ? `${Number(a)}h` : `${Number(a)}h${b}`;
};

/** Agrupa dias consecutivos com a mesma faixa: "Segunda a sexta · 6h às 20h". */
export function resumoHorarios(): { dias: string; faixa: string }[] {
  const h = CONFIG.horarios;
  const ordem = [1, 2, 3, 4, 5, 6, 0];
  const grupos: { ini: number; fim: number; f: Faixa | null }[] = [];
  for (const d of ordem) {
    const f = h[d] ?? null;
    const ult = grupos[grupos.length - 1];
    const igual = ult && JSON.stringify(ult.f) === JSON.stringify(f);
    if (igual) ult.fim = d;
    else grupos.push({ ini: d, fim: d, f });
  }
  return grupos.map((g) => {
    const nome =
      g.ini === g.fim
        ? NOMES[g.ini]
        : `${NOMES[g.ini]} ${g.fim === ordem[ordem.indexOf(g.ini) + 1] ? "e" : "a"} ${NOMES[g.fim].toLowerCase()}`;
    return {
      dias: nome,
      faixa: g.f ? `${curto(g.f.abre)} às ${curto(g.f.fecha)}` : "Fechado",
    };
  });
}

export const diaAtende = (d: number) => Boolean(CONFIG.horarios[d]);

/** Blocos de 1 hora do dia: começa na abertura, termina 1h antes do fechamento, sem o intervalo. */
export function blocosDoDia(d: number): string[] {
  const f = CONFIG.horarios[d];
  if (!f) return [];
  const out: string[] = [];
  const iv = CONFIG.intervalo;
  for (let m = min(f.abre); m + 60 <= min(f.fecha); m += 60) {
    if (iv && m < min(iv.fecha) && m + 60 > min(iv.abre)) continue;
    out.push(hh(m));
  }
  return out;
}

export const periodo = (h: string) => {
  const m = min(h);
  return m < 12 * 60 ? "Manhã" : m < 18 * 60 ? "Tarde" : "Noite";
};
