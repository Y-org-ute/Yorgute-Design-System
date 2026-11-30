import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type NavListItem = {
  href: string;
  label: ReactNode;
  icon?: ReactNode;
  /** Número no fim (ex.: recados novos). 0 some. */
  count?: number;
  current?: boolean;
};

export type NavListProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  items: NavListItem[];
  /** Nome da navegação pro leitor de tela. Padrão: "Navegação". */
  label?: string;
  /** Título visível acima dos links. */
  title?: ReactNode;
  /** Troque o <a> pelo link do seu framework (Next, Remix): recebe href, className, aria-current e children. */
  renderLink?: (props: { href: string; className: string; "aria-current"?: "page"; children: ReactNode }) => ReactNode;
};

/** Navegação lateral (desktop): lista vertical de links, com a página atual marcada. Antes: SideNavigation. */
export function NavList({ items, label, title, renderLink, className, ...rest }: NavListProps) {
  const { messages } = useYds();
  return (
    <nav {...rest} aria-label={label ?? messages.navigation} className={["yds-navlist", className].filter(Boolean).join(" ")}>
      {title ? <p className="yds-navlist__title">{title}</p> : null}
      <ul className="yds-navlist__list">
        {items.map((it) => {
          const children = (
            <>
              {it.icon ? <span className="yds-navlist__icon" aria-hidden="true">{it.icon}</span> : null}
              <span className="yds-navlist__label">{it.label}</span>
              {it.count ? <span className="yds-navlist__count">{it.count}</span> : null}
            </>
          );
          const props = { href: it.href, className: "yds-navlist__link", "aria-current": it.current ? ("page" as const) : undefined, children };
          return <li key={it.href}>{renderLink ? renderLink(props) : <a {...props} />}</li>;
        })}
      </ul>
    </nav>
  );
}
