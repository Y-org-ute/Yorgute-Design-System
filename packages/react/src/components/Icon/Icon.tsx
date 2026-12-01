import type { HTMLAttributes, ReactNode } from "react";

export type IconProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  /** O SVG. Recomendado: um ícone do Phosphor (`@phosphor-icons/react`), como `<HeartIcon />`. Qualquer SVG funciona. */
  children: ReactNode;
  /** `sm` 16: ao lado de texto (decisão 0009) · `md` 20 (padrão): ícone sozinho · `lg` 24: destaque. */
  size?: "sm" | "md" | "lg";
  /** Se o ícone sozinho carrega significado, descreva aqui. Sem label, ele é decorativo. */
  label?: string;
};

/**
 * A caixa de todo ícone: tamanho fixo, cor herdada do texto e acessibilidade certa
 * (decorativo some pro leitor; com label, vira imagem com nome). Antes chamava IconRenderer.
 *
 * @example
 * import { HeartIcon } from "@phosphor-icons/react";
 * <Icon label="Curtido"><HeartIcon weight="fill" /></Icon>
 */
export function Icon({ children, size = "md", label, className, ...rest }: IconProps) {
  return (
    <span
      {...rest}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={["yds-icon", `yds-icon--${size}`, className].filter(Boolean).join(" ")}
    >
      {children}
    </span>
  );
}
