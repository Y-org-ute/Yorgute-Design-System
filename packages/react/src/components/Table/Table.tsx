import type { ReactNode, TableHTMLAttributes } from "react";

export type TableProps = TableHTMLAttributes<HTMLTableElement> & {
  /** Título da tabela, lido pelo leitor de tela. Use `captionHidden` se já houver título visível. */
  caption: ReactNode;
  captionHidden?: boolean;
  /** Linhas com fundo alternado. */
  striped?: boolean;
  children: ReactNode;
};

/**
 * Tabela com HTML de verdade (thead, th scope, td) e rolagem lateral própria no celular,
 * sem empurrar a página. Coloque `className="yds-num"` em células de número pra alinhar à direita.
 */
export function Table({ caption, captionHidden = false, striped = false, className, children, ...rest }: TableProps) {
  return (
    <div className="yds-table-wrap" tabIndex={0} role="region" aria-label={typeof caption === "string" ? caption : undefined}>
      <table {...rest} className={["yds-table", striped && "yds-table--striped", className].filter(Boolean).join(" ")}>
        <caption className={captionHidden ? "yds-visually-hidden" : "yds-table__caption"}>{caption}</caption>
        {children}
      </table>
    </div>
  );
}
