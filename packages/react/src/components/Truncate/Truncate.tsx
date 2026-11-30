import { useEffect, useId, useRef, useState, type ElementType, type HTMLAttributes } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type TruncateProps = HTMLAttributes<HTMLElement> & {
  /** Linhas visíveis antes de cortar. Padrão: 3. */
  lines?: number;
  /** Mostra "Ver mais / Ver menos" quando o texto passa do limite. Padrão: true. */
  expandable?: boolean;
  /** Tag do texto. Padrão: div. */
  as?: ElementType;
};

/** Corta texto longo em N linhas com "…", e deixa abrir. O botão só aparece se o texto foi cortado de verdade. */
export function Truncate({ lines = 3, expandable = true, as: Tag = "div", className, children, style, ...rest }: TruncateProps) {
  const { messages } = useYds();
  const ref = useRef<HTMLElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const check = () => setClamped(el.scrollHeight - el.clientHeight > 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [children, lines]);

  return (
    <div className={["yds-truncate", className].filter(Boolean).join(" ")}>
      <Tag
        {...rest}
        id={id}
        ref={ref}
        className={["yds-truncate__text", !open && "yds-truncate__text--clamped"].filter(Boolean).join(" ")}
        style={{ ...style, ["--yds-truncate-lines" as string]: lines }}
      >
        {children}
      </Tag>
      {expandable && (clamped || open) ? (
        <button type="button" className="yds-truncate__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          {open ? messages.showLess : messages.showMore}
        </button>
      ) : null}
    </div>
  );
}
