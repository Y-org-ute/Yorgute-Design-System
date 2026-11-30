import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type BreadcrumbItem = { label: ReactNode; href?: string };

export type BreadcrumbsProps = HTMLAttributes<HTMLElement> & {
  /** Do mais geral pro atual. O último é a página atual e não vira link. */
  items: BreadcrumbItem[];
  /** Troque o <a> pelo link do seu framework (ex.: o Link do Next). */
  renderLink?: (item: BreadcrumbItem & { href: string }, className: string) => ReactNode;
};

/** Trilha de navegação: onde a pessoa está e o caminho de volta. */
export function Breadcrumbs({ items, renderLink, className, ...rest }: BreadcrumbsProps) {
  const { messages } = useYds();
  return (
    <nav aria-label={messages.breadcrumbs} {...rest} className={["yds-breadcrumbs", className].filter(Boolean).join(" ")}>
      <ol className="yds-breadcrumbs__list">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="yds-breadcrumbs__item">
              {last || !item.href ? (
                <span className="yds-breadcrumbs__current" aria-current={last ? "page" : undefined}>{item.label}</span>
              ) : renderLink ? (
                renderLink(item as BreadcrumbItem & { href: string }, "yds-breadcrumbs__link")
              ) : (
                <a className="yds-breadcrumbs__link" href={item.href}>{item.label}</a>
              )}
              {!last ? <span className="yds-breadcrumbs__sep" aria-hidden="true">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
