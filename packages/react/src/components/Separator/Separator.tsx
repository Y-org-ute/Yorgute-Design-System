import { Separator as BaseSeparator } from "@base-ui/react/separator";
import type { ReactNode } from "react";

export type SeparatorProps = {
  orientation?: "horizontal" | "vertical";
  /** Texto no meio da linha, como "ou" entre login com Google e com email. */
  label?: ReactNode;
  /** Só enfeite, sem significado pro leitor de tela. Padrão: false. */
  decorative?: boolean;
  className?: string;
};

/** Linha que separa grupos de conteúdo. Antes: Divider. */
export function Separator({ orientation = "horizontal", label, decorative = false, className }: SeparatorProps) {
  const cls = ["yds-separator", `yds-separator--${orientation}`, label && "yds-separator--label", className].filter(Boolean).join(" ");
  if (decorative) return <div aria-hidden="true" className={cls}>{label ? <span className="yds-separator__label">{label}</span> : null}</div>;
  return (
    <BaseSeparator orientation={orientation} className={cls}>
      {label ? <span className="yds-separator__label">{label}</span> : null}
    </BaseSeparator>
  );
}
