import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { ChevronLeftIcon, ChevronRightIcon } from "../../icons/internal.js";

export type PaginationProps = Omit<HTMLAttributes<HTMLElement>, "onChange"> & {
  /** Página atual, começando em 1. */
  page: number;
  /** Total de páginas. */
  total: number;
  /** Com getHref, vira links (bom pra SEO e pra abrir em nova aba). Sem, vira botões. */
  getHref?: (page: number) => string;
  onPageChange?: (page: number) => void;
  /** Páginas vizinhas da atual que aparecem. Padrão: 1. */
  siblings?: number;
};

/** Os números a mostrar: 1 … 4 5 6 … 20. */
export function paginationRange(page: number, total: number, siblings = 1): (number | "…")[] {
  const pages = new Set<number>([1, total]);
  for (let p = page - siblings; p <= page + siblings; p++) if (p >= 1 && p <= total) pages.add(p);
  const sorted = [...pages].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0) {
      const gap = p - sorted[i - 1];
      if (gap === 2) out.push(p - 1);
      else if (gap > 2) out.push("…");
    }
    out.push(p);
  });
  return out;
}

/** Paginação com anterior, próxima e números. A página atual é anunciada com aria-current. */
export function Pagination({ page, total, getHref, onPageChange, siblings = 1, className, ...rest }: PaginationProps) {
  const { messages } = useYds();
  if (total <= 1) return null;
  const item = (p: number, content: ReactNode, opts: { label: string; current?: boolean; disabled?: boolean; extra?: string }) => {
    const cls = ["yds-pagination__item", opts.current && "yds-pagination__item--current", opts.extra].filter(Boolean).join(" ");
    if (opts.disabled) return <span className={`${cls} yds-pagination__item--disabled`} aria-hidden="true">{content}</span>;
    return getHref ? (
      <a className={cls} href={getHref(p)} aria-label={opts.label} aria-current={opts.current ? "page" : undefined} onClick={onPageChange ? () => onPageChange(p) : undefined}>{content}</a>
    ) : (
      <button type="button" className={cls} aria-label={opts.label} aria-current={opts.current ? "page" : undefined} onClick={() => onPageChange?.(p)}>{content}</button>
    );
  };
  return (
    <nav aria-label={messages.pagination} {...rest} className={["yds-pagination", className].filter(Boolean).join(" ")}>
      <ul className="yds-pagination__list">
        <li>{item(page - 1, <><ChevronLeftIcon /><span className="yds-pagination__word">{messages.previous}</span></>, { label: messages.previous, disabled: page <= 1, extra: "yds-pagination__item--step" })}</li>
        {paginationRange(page, total, siblings).map((p, i) => (
          <li key={i}>{p === "…" ? <span className="yds-pagination__gap" aria-hidden="true">…</span> : item(p, p, { label: messages.page(p), current: p === page })}</li>
        ))}
        <li>{item(page + 1, <><span className="yds-pagination__word">{messages.next}</span><ChevronRightIcon /></>, { label: messages.next, disabled: page >= total, extra: "yds-pagination__item--step" })}</li>
      </ul>
    </nav>
  );
}
