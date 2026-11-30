import type { CSSProperties, HTMLAttributes } from "react";

export type SkeletonProps = HTMLAttributes<HTMLSpanElement> & {
  /** `text` (padrão), `rect` ou `circle`. */
  shape?: "text" | "rect" | "circle";
  /** Linhas de texto (só pro shape `text`). A última fica mais curta, como num parágrafo de verdade. */
  lines?: number;
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
};

/**
 * Esqueleto de carregamento. É invisível pro leitor de tela: marque o container
 * que está carregando com aria-busy="true" (e um texto como "Carregando").
 */
export function Skeleton({ shape = "text", lines = 1, width, height, className, style, ...rest }: SkeletonProps) {
  const cls = (extra?: string) => ["yds-skeleton", `yds-skeleton--${shape}`, extra, className].filter(Boolean).join(" ");
  if (shape === "text" && lines > 1) {
    return (
      <span {...rest} aria-hidden="true" className="yds-skeleton-lines" style={{ width, ...style }}>
        {Array.from({ length: lines }, (_, i) => (
          <span key={i} className={cls(i === lines - 1 ? "yds-skeleton--last" : undefined)} />
        ))}
      </span>
    );
  }
  return <span {...rest} aria-hidden="true" className={cls()} style={{ width, height, ...style }} />;
}
