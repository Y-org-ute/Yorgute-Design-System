import { createElement, type HTMLAttributes, type ReactNode } from "react";

export type VisuallyHiddenProps = HTMLAttributes<HTMLElement> & {
  /** Padrão: span. */
  as?: "span" | "div" | "h1" | "h2" | "h3" | "p" | "label";
  children: ReactNode;
};

/** Texto que só o leitor de tela lê. Pra contexto que a tela já mostra com ícone ou layout ("3 recados novos"). */
export function VisuallyHidden({ as = "span", className, children, ...rest }: VisuallyHiddenProps) {
  return createElement(as, { ...rest, className: ["yds-visually-hidden", className].filter(Boolean).join(" ") }, children);
}
