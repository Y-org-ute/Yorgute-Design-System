import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

export type SplitLayoutProps = HTMLAttributes<HTMLDivElement> & {
  /** Conteúdo da coluna lateral. */
  aside: ReactNode;
  /** Lado da coluna lateral. Padrão: end (direita). */
  side?: "start" | "end";
  /** Largura da lateral. Padrão: 320px. */
  asideWidth?: CSSProperties["width"];
  /** Empilha quando o próprio container tem menos de 760px. */
  children: ReactNode;
};

/** Duas colunas que empilham no celular. Mede o próprio espaço (container query), não a tela. */
export function SplitLayout({ aside, side = "end", asideWidth = "320px", className, style, children, ...rest }: SplitLayoutProps) {
  return (
    <div {...rest} className={["yds-split", `yds-split--${side}`, className].filter(Boolean).join(" ")} style={{ ...style, ["--yds-split-aside" as string]: typeof asideWidth === "number" ? `${asideWidth}px` : asideWidth }}>
      <div className="yds-split__inner">
        <div className="yds-split__main">{children}</div>
        <div className="yds-split__aside">{aside}</div>
      </div>
    </div>
  );
}
