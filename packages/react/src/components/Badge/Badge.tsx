import type { HTMLAttributes, ReactNode } from "react";

export type BadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  /** Número a mostrar. 0 esconde o badge (a não ser com `showZero`). */
  count?: number;
  /** Acima disso vira "99+". Padrão: 99. */
  max?: number;
  showZero?: boolean;
  /** Só um pontinho, sem número (ex.: tem novidade). */
  dot?: boolean;
  /** `danger` (padrão) · `accent` · `primary` · `neutral`. */
  tone?: "danger" | "accent" | "primary" | "neutral";
  /** O que o número significa, pro leitor de tela: "3 recados novos". Sem isso, o número é lido sozinho. */
  label?: string;
  /** O elemento onde o badge gruda no canto (ícone, avatar). Sem children, o badge fica solto na linha. */
  children?: ReactNode;
};

/** Contador ou pontinho de novidade grudado num ícone ou avatar. Pra rótulo de texto, use Tag. */
export function Badge({ count = 0, max = 99, showZero = false, dot = false, tone = "danger", label, className, children, ...rest }: BadgeProps) {
  const visible = dot || count > 0 || showZero;
  const text = count > max ? `${max}+` : String(count);
  const mark = visible ? (
    <span {...(children ? {} : rest)} className={["yds-badge", `yds-badge--${tone}`, dot && "yds-badge--dot", !children && className].filter(Boolean).join(" ")}>
      {dot ? null : <span aria-hidden={label ? true : undefined}>{text}</span>}
      {label ? <span className="yds-visually-hidden">{label}</span> : null}
    </span>
  ) : null;
  if (!children) return mark;
  return (
    <span {...rest} className={["yds-badge-anchor", className].filter(Boolean).join(" ")}>
      {children}
      {mark}
    </span>
  );
}
