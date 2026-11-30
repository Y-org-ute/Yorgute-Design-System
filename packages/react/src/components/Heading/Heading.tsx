import { createElement, type HTMLAttributes, type ReactNode } from "react";

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Nível pro leitor de tela (h1 a h6). Siga a ordem da página, sem pular. */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  /** Tamanho visual, independente do nível. Padrão: segue o nível. */
  size?: "display" | "lg" | "md" | "sm";
  children: ReactNode;
};

const defaultSize = { 1: "lg", 2: "lg", 3: "md", 4: "sm", 5: "sm", 6: "sm" } as const;

/** Título com nível (semântica) separado do tamanho (visual). Antes chamava HeadingContent. */
export function Heading({ level, size, className, children, ...rest }: HeadingProps) {
  return createElement(`h${level}`, { ...rest, className: ["yds-heading", `yds-heading--${size ?? defaultSize[level]}`, className].filter(Boolean).join(" ") }, children);
}
