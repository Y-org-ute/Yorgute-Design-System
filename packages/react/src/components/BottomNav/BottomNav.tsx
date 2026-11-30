import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type BottomNavItem = {
  href: string;
  label: string;
  icon: ReactNode;
  /** Ícone quando é a página atual (ex.: versão preenchida). */
  activeIcon?: ReactNode;
  /** Bolinha de aviso. Número aparece; true vira só um ponto. */
  badge?: number | boolean;
  current?: boolean;
};

export type BottomNavProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  /** De 3 a 5 destinos. */
  items: BottomNavItem[];
  label?: string;
  renderLink?: (props: { href: string; className: string; "aria-current"?: "page"; children: ReactNode }) => ReactNode;
};

/** Barra de navegação do celular, fixa embaixo, com área segura do iPhone. Some a partir de 900px. Antes: MobileNavigation. */
export function BottomNav({ items, label, renderLink, className, ...rest }: BottomNavProps) {
  const { messages } = useYds();
  return (
    <nav {...rest} aria-label={label ?? messages.navigation} className={["yds-bottomnav", className].filter(Boolean).join(" ")}>
      <ul className="yds-bottomnav__list">
        {items.map((it) => {
          const children = (
            <>
              <span className="yds-bottomnav__icon" aria-hidden="true">
                {it.current && it.activeIcon ? it.activeIcon : it.icon}
                {it.badge ? <span className={typeof it.badge === "number" ? "yds-bottomnav__badge" : "yds-bottomnav__dot"}>{typeof it.badge === "number" ? (it.badge > 99 ? "99+" : it.badge) : null}</span> : null}
              </span>
              <span className="yds-bottomnav__label">{it.label}</span>
              {typeof it.badge === "number" ? <span className="yds-visually-hidden"> ({it.badge})</span> : null}
            </>
          );
          const props = { href: it.href, className: "yds-bottomnav__link", "aria-current": it.current ? ("page" as const) : undefined, children };
          return <li key={it.href}>{renderLink ? renderLink(props) : <a {...props} />}</li>;
        })}
      </ul>
    </nav>
  );
}
