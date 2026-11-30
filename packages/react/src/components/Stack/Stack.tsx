import { createElement, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";

type Space = 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40;

export type StackProps = HTMLAttributes<HTMLElement> & {
  /** `vertical` (padrão) empilha; `horizontal` põe lado a lado. */
  direction?: "vertical" | "horizontal";
  /** Espaço entre os itens, nos tokens de espaço. Padrão: 16. */
  gap?: Space;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between";
  /** Quebra linha quando não cabe (bom pra fileira de tags e botões). */
  wrap?: boolean;
  /** Elemento da caixa. Padrão: div. Use `ul` pra lista de verdade. */
  as?: "div" | "section" | "ul" | "ol" | "nav" | "header" | "footer";
  children?: ReactNode;
};

const flex = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline", between: "space-between" } as const;

/** Caixa de layout: empilha ou enfileira com o espaço dos tokens. Acaba com margin solta entre componentes. */
export function Stack({ direction = "vertical", gap = 16, align, justify, wrap = false, as = "div", className, style, children, ...rest }: StackProps) {
  const vars = {
    "--yds-stack-gap": gap === 0 ? "0" : `var(--yds-space-${gap})`,
    ...(align ? { "--yds-stack-align": flex[align] } : null),
    ...(justify ? { "--yds-stack-justify": flex[justify] } : null),
    ...style,
  } as CSSProperties;
  return createElement(as, { ...rest, style: vars, className: ["yds-stack", `yds-stack--${direction}`, wrap && "yds-stack--wrap", className].filter(Boolean).join(" ") }, children);
}
