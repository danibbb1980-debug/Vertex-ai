import { CONFIG, type Horario } from "../config";

const toMin = (h: string) => {
  const [hh, mm] = h.split(":").map(Number);
  return hh * 60 + mm;
};
const toHora = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Converte "aaaa-mm-dd" em Date local (sem fuso). */
export function parseData(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

export function hojeISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function formatarData(iso: string): string {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

export function horarioDoDia(iso: string): Horario | null {
  const d = parseData(iso);
  if (!d) return null;
  const dia = d.getDay();
  return CONFIG.horarios.find((h) => (h.dias as readonly number[]).includes(dia)) ?? null;
}

/**
 * Blocos de 1 hora que terminam até o fechamento, sem o intervalo.
 * Seg-qui 07:00-20:00 => 07:00 ... 19:00. Sexta 07:00-18:00 => 07:00 ... 17:00.
 */
export function blocosDoDia(iso: string): string[] {
  const h = horarioDoDia(iso);
  if (!h) return [];
  const out: string[] = [];
  const fim = toMin(h.fecha);
  for (let t = toMin(h.abre); t + 60 <= fim; t += 60) {
    if (h.intervalo) {
      const i0 = toMin(h.intervalo.inicio);
      const i1 = toMin(h.intervalo.fim);
      if (t < i1 && t + 60 > i0) continue;
    }
    out.push(toHora(t));
  }
  return out;
}

/** Horário em texto curto: "07h às 20h". */
export function faixa(h: Horario): string {
  const f = (s: string) => (s.endsWith(":00") ? `${s.slice(0, 2)}h` : s.replace(":", "h"));
  return `${f(h.abre)} às ${f(h.fecha)}`;
}
