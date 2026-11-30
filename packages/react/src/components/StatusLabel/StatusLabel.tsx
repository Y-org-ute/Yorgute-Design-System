import type { HTMLAttributes, ReactNode } from "react";

export type StatusLabelProps = HTMLAttributes<HTMLSpanElement> & {
  /** `neutral`, `info`, `success`, `danger` ou `highlight` (destaque, na cor de accent). */
  status?: "neutral" | "info" | "success" | "danger" | "highlight";
  /** Bolinha antes do texto (ex.: "online"). A cor nunca é a única informação: o texto diz o estado. */
  dot?: boolean;
  children: ReactNode;
};

/** Estado de alguma coisa: "Rascunho", "Publicado", "Online", "Novo". Antes chamava StatusPill. */
export function StatusLabel({ status = "neutral", dot = false, className, children, ...rest }: StatusLabelProps) {
  return (
    <span {...rest} className={["yds-status", `yds-status--${status}`, className].filter(Boolean).join(" ")}>
      {dot ? <span className="yds-status__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
