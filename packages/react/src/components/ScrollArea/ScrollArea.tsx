import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import type { CSSProperties, ReactNode } from "react";

export type ScrollAreaProps = {
  children: ReactNode;
  /** Altura máxima antes de rolar (ex.: 320 ou "50vh"). */
  maxHeight?: number | string;
  /** Rolagem `vertical` (padrão), `horizontal` ou `both`. */
  orientation?: "vertical" | "horizontal" | "both";
  /** Nome da região pro leitor de tela, se o conteúdo for importante (ex.: "Lista de membros"). */
  label?: string;
  className?: string;
};

/**
 * Área com rolagem própria e barra fininha nos tokens do sotaque. A rolagem continua nativa
 * (roda do mouse, toque, teclado), com sombrinha avisando que tem mais conteúdo.
 */
export function ScrollArea({ children, maxHeight, orientation = "vertical", label, className }: ScrollAreaProps) {
  const style = maxHeight !== undefined ? ({ "--yds-scroll-max": typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight } as CSSProperties) : undefined;
  return (
    <BaseScrollArea.Root className={["yds-scroll", className].filter(Boolean).join(" ")} style={style}>
      <BaseScrollArea.Viewport className="yds-scroll__viewport" aria-label={label} role={label ? "region" : undefined}>
        <BaseScrollArea.Content className="yds-scroll__content">{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      {orientation !== "horizontal" ? (
        <BaseScrollArea.Scrollbar orientation="vertical" className="yds-scroll__bar"><BaseScrollArea.Thumb className="yds-scroll__thumb" /></BaseScrollArea.Scrollbar>
      ) : null}
      {orientation !== "vertical" ? (
        <BaseScrollArea.Scrollbar orientation="horizontal" className="yds-scroll__bar"><BaseScrollArea.Thumb className="yds-scroll__thumb" /></BaseScrollArea.Scrollbar>
      ) : null}
    </BaseScrollArea.Root>
  );
}
