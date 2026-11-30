import type { HTMLAttributes, ReactNode } from "react";

export type ListProps = HTMLAttributes<HTMLUListElement> & {
  /** Linhas separadas por borda fina. Padrão: true. */
  divided?: boolean;
  children: ReactNode;
};

/** Lista de linhas (pessoas, espaços, configurações). Cada linha é um ListItem. */
export function List({ divided = true, className, children, ...rest }: ListProps) {
  return <ul {...rest} className={["yds-list", divided && "yds-list--divided", className].filter(Boolean).join(" ")}>{children}</ul>;
}

export type ListItemProps = Omit<HTMLAttributes<HTMLLIElement>, "title" | "onClick"> & {
  title: ReactNode;
  description?: ReactNode;
  /** Antes do texto: Avatar, ícone, Image. */
  leading?: ReactNode;
  /** Depois do texto: Tag, Switch, Button, chevron. */
  trailing?: ReactNode;
  /** A linha inteira vira link. */
  href?: string;
  /** A linha inteira vira botão. Não use junto com controles no trailing. */
  onClick?: () => void;
  /** Linha em destaque (ex.: amizade, regra do Yorgute: fundo amarelinho). */
  highlight?: boolean;
};

export function ListItem({ title, description, leading, trailing, href, onClick, highlight = false, className, ...rest }: ListItemProps) {
  const body = (
    <>
      {leading ? <span className="yds-list__leading">{leading}</span> : null}
      <span className="yds-list__text">
        <span className="yds-list__title">{title}</span>
        {description ? <span className="yds-list__description">{description}</span> : null}
      </span>
    </>
  );
  return (
    <li {...rest} className={["yds-list__item", highlight && "yds-list__item--highlight", className].filter(Boolean).join(" ")}>
      {href ? <a className="yds-list__row yds-list__row--action" href={href}>{body}</a>
        : onClick ? <button type="button" className="yds-list__row yds-list__row--action" onClick={onClick}>{body}</button>
        : <span className="yds-list__row">{body}</span>}
      {trailing ? <span className="yds-list__trailing">{trailing}</span> : null}
    </li>
  );
}
