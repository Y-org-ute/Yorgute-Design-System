import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { XIcon } from "../../icons/internal.js";

export type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** Texto do chip. Também vira o rótulo do botão de remover. */
  children: string;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  icon?: ReactNode;
  /** Mostra o X pra remover (ex.: filtro aplicado). */
  onRemove?: () => void;
  ref?: Ref<HTMLButtonElement>;
};

/** Filtro ou escolha que liga e desliga (aria-pressed). Pra rótulo estático, use Tag. */
export function Chip({ children, selected = false, onSelectedChange, icon, onRemove, className, onClick, ref, ...rest }: ChipProps) {
  const { messages } = useYds();
  const classes = ["yds-chip", selected && "yds-chip--selected", onRemove && "yds-chip--removable", className].filter(Boolean).join(" ");
  const main = (
    <button
      {...rest}
      ref={ref}
      type="button"
      aria-pressed={selected}
      className={onRemove ? "yds-chip__main" : classes}
      onClick={(e) => { onClick?.(e); onSelectedChange?.(!selected); }}
    >
      {icon ? <span className="yds-chip__icon" aria-hidden="true">{icon}</span> : null}
      <span className="yds-chip__label">{children}</span>
    </button>
  );
  if (!onRemove) return main;
  // HTML não deixa botão dentro de botão: com remover, viram dois botões lado a lado.
  return (
    <span className={classes}>
      {main}
      <button type="button" className="yds-chip__remove" aria-label={messages.remove(children)} onClick={onRemove}><XIcon /></button>
    </span>
  );
}
