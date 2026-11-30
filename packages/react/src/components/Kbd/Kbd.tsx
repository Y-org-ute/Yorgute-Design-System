import type { HTMLAttributes, ReactNode } from "react";

export type KbdProps = HTMLAttributes<HTMLElement> & {
  /** Uma tecla (`<Kbd>Esc</Kbd>`) ou um atalho inteiro (`keys={["⌘", "K"]}`). */
  children?: ReactNode;
  /** Atalho com várias teclas: cada uma vira uma tecla, separadas por `+`. */
  keys?: string[];
};

/** Tecla ou atalho de teclado, como em "aperte ⌘ K pra buscar". Usa o <kbd> do HTML. */
export function Kbd({ keys, children, className, ...rest }: KbdProps) {
  if (keys) {
    return (
      <kbd {...rest} className={["yds-kbd-combo", className].filter(Boolean).join(" ")}>
        {keys.map((k, i) => (
          <span key={`${k}-${i}`} className="yds-kbd-combo__part">
            {i > 0 ? <span className="yds-kbd-combo__plus" aria-hidden="true">+</span> : null}
            <kbd className="yds-kbd">{k}</kbd>
          </span>
        ))}
      </kbd>
    );
  }
  return <kbd {...rest} className={["yds-kbd", className].filter(Boolean).join(" ")}>{children}</kbd>;
}
