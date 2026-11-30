import { useId, type HTMLAttributes, type ReactNode } from "react";
import { MadeWithYorgute } from "../MadeWithYorgute/MadeWithYorgute.js";

export type FooterColumn = { title: ReactNode; links: { label: ReactNode; href: string }[] };

export type FooterProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  /** Logo ou nome, com uma frase curta. */
  brand?: ReactNode;
  /** Colunas de links. Cada uma vira uma navegação com título. */
  columns?: FooterColumn[];
  /** Linha de baixo: ©, termos, privacidade. */
  bottom?: ReactNode;
  /** Mostra o selo "Feito com Yorgute DS" (opcional, é um pedido, não obrigação). */
  madeWith?: boolean;
  children?: ReactNode;
};

/** Rodapé do site: marca, colunas de links e a linha legal. Usa <footer>, que o leitor de tela reconhece como rodapé. */
export function Footer({ brand, columns = [], bottom, madeWith = false, className, children, ...rest }: FooterProps) {
  const id = useId();
  return (
    <footer {...rest} className={["yds-footer", className].filter(Boolean).join(" ")}>
      <div className="yds-footer__inner">
        {brand || columns.length ? (
          <div className="yds-footer__top">
            {brand ? <div className="yds-footer__brand">{brand}</div> : null}
            {columns.map((col, i) => (
              <nav key={i} className="yds-footer__column" aria-labelledby={`${id}-c${i}`}>
                <p id={`${id}-c${i}`} className="yds-footer__title">{col.title}</p>
                <ul className="yds-footer__links">
                  {col.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
                </ul>
              </nav>
            ))}
          </div>
        ) : null}
        {children}
        {bottom || madeWith ? (
          <div className="yds-footer__bottom">
            {bottom ? <div className="yds-footer__legal">{bottom}</div> : <span />}
            {madeWith ? <MadeWithYorgute /> : null}
          </div>
        ) : null}
      </div>
    </footer>
  );
}
