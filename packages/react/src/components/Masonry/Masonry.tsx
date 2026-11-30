import { Children, useCallback, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type MasonryProps = {
  children: ReactNode;
  /** Largura mínima de cada coluna, em px. O número de colunas sai daí. Padrão: 240. */
  minColumnWidth?: number;
  /** Espaço entre itens, nos tokens. Padrão: 16. */
  gap?: 8 | 12 | 16 | 24;
  /** Elemento da lista. Padrão: ul (cada filho vira li). */
  as?: "ul" | "div";
  label?: string;
  className?: string;
};

const useIsoLayoutEffect = typeof window === "undefined" ? () => {} : useLayoutEffect;

/**
 * Grade de alturas diferentes (fotos, recados) que encaixa cada item na coluna mais curta.
 * A ordem do HTML continua a ordem dos itens: Tab e leitor de tela seguem 1, 2, 3, e não coluna por coluna.
 */
export function Masonry({ children, minColumnWidth = 240, gap = 16, as = "ul", label, className }: MasonryProps) {
  const box = useRef<HTMLElement>(null);
  const [layout, setLayout] = useState<{ height: number; pos: { x: number; y: number; w: number }[] } | null>(null);
  const items = Children.toArray(children);

  const measure = useCallback(() => {
    const el = box.current;
    if (!el) return;
    const px = parseFloat(getComputedStyle(el).getPropertyValue("--yds-masonry-gap")) || gap;
    const width = el.clientWidth;
    const cols = Math.max(1, Math.floor((width + px) / (minColumnWidth + px)));
    const colW = (width - px * (cols - 1)) / cols;
    const heights = new Array(cols).fill(0);
    const pos: { x: number; y: number; w: number }[] = [];
    for (const child of Array.from(el.children) as HTMLElement[]) {
      child.style.width = `${colW}px`;
      const c = heights.indexOf(Math.min(...heights));
      pos.push({ x: c * (colW + px), y: heights[c], w: colW });
      heights[c] += child.offsetHeight + px;
    }
    setLayout({ height: Math.max(0, Math.max(...heights) - px), pos });
  }, [gap, minColumnWidth]);

  useIsoLayoutEffect(() => {
    measure();
    const el = box.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    for (const c of Array.from(el.children)) ro.observe(c);
    return () => ro.disconnect();
  }, [measure, items.length]);

  const Tag = as;
  const Item = as === "ul" ? "li" : "div";
  return (
    <Tag
      ref={box as never}
      aria-label={label}
      className={["yds-masonry", layout && "yds-masonry--ready", className].filter(Boolean).join(" ")}
      style={{ ["--yds-masonry-gap" as string]: `var(--yds-space-${gap})`, ["--yds-masonry-min" as string]: `${minColumnWidth}px`, height: layout ? layout.height : undefined } as CSSProperties}
    >
      {items.map((child, i) => {
        const p = layout?.pos[i];
        return (
          <Item key={i} className="yds-masonry__item" style={p ? { transform: `translate(${p.x}px, ${p.y}px)`, width: p.w } : undefined}>
            {child}
          </Item>
        );
      })}
    </Tag>
  );
}
