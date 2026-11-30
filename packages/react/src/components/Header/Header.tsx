import type { HTMLAttributes, ReactNode } from "react";

export type HeaderProps = HTMLAttributes<HTMLElement> & {
  /** Marca (logo ou nome), geralmente um link pra home. */
  logo: ReactNode;
  /** Links do meio (desktop). */
  nav?: ReactNode;
  /** Ações à direita: busca, sino, avatar, botão. */
  actions?: ReactNode;
  /** Gruda no topo ao rolar. Padrão: true. */
  sticky?: boolean;
};

/** A barra do topo. Separada do AppShell pra servir também em páginas públicas. */
export function Header({ logo, nav, actions, sticky = true, className, ...rest }: HeaderProps) {
  return (
    <header {...rest} className={["yds-header", sticky && "yds-header--sticky", className].filter(Boolean).join(" ")}>
      <div className="yds-header__inner">
        <div className="yds-header__logo">{logo}</div>
        {nav ? <div className="yds-header__nav">{nav}</div> : null}
        {actions ? <div className="yds-header__actions">{actions}</div> : null}
      </div>
    </header>
  );
}
