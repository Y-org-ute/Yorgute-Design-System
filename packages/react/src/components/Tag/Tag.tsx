import type { HTMLAttributes, ReactNode } from "react";

export type TagTone = "neutral" | "primary" | "accent" | "info" | "success" | "danger";

export type TagProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: TagTone;
  /** `rounded` (padrão), `square`, ou `flag`: a bandeirola, com a ponta recortada. */
  shape?: "rounded" | "square" | "flag";
  /** Ícone antes do texto. Decorativo. */
  icon?: ReactNode;
  children: ReactNode;
};

/** Rótulo estático (categoria, tipo, marcação). Não é clicável: pra filtrar ou escolher, use Chip. */
export function Tag({ tone = "neutral", shape = "rounded", icon, className, children, ...rest }: TagProps) {
  return (
    <span {...rest} className={["yds-tag", `yds-tag--${tone}`, `yds-tag--${shape}`, className].filter(Boolean).join(" ")}>
      {icon ? <span className="yds-tag__icon" aria-hidden="true">{icon}</span> : null}
      <span className="yds-tag__label">{children}</span>
    </span>
  );
}
