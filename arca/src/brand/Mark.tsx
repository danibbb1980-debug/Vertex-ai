import { useId } from "react";
import { A_PATH, ARCA_PATH, BAND, MARK_VIEWBOX } from "./paths";

/** Marca recriada em vetor: "A" serifado com "Arca" em script atravessando a faixa recortada. */
export function Mark({ className, title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <defs>
        <mask id={`band-${id}`} maskUnits="userSpaceOnUse" x="-200" y="0" width="1400" height="1200">
          <rect x="-200" y="0" width="1400" height="1200" fill="#fff" />
          <rect x="-200" y={BAND.y} width="1400" height={BAND.h} fill="#000" />
        </mask>
      </defs>
      <path d={A_PATH} fill="currentColor" mask={`url(#band-${id})`} />
      <path d={ARCA_PATH} fill="currentColor" />
    </svg>
  );
}

/** Selo compacto para o header/rodapé: marca + nome em caixa-alta. */
export function Wordmark({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className="flex items-center gap-3">
      <Mark className="h-10 w-auto shrink-0" />
      <span
        className={`label hidden leading-[1.35] tracking-[0.2em] min-[380px]:block ${
          tone === "light" ? "text-paper/85" : "text-ink/80"
        }`}
        style={{ fontSize: "0.625rem" }}
      >
        Fisioterapia
        <br />
        Especializada
      </span>
    </span>
  );
}
