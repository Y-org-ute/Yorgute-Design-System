import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type Presence = "online" | "away" | "busy" | "offline" | "live";

export type LiveIndicatorProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  status: Presence;
  /** Texto visível ao lado. Padrão: o nome do status ("Ao vivo"). `false` deixa só a bolinha (com nome pro leitor de tela). */
  label?: ReactNode | false;
  /** Gruda a bolinha no canto de um Avatar (passe o avatar como filho). */
  children?: ReactNode;
};

/**
 * Bolinha de presença ou "Ao vivo". A cor nunca fala sozinha: cada status tem forma própria
 * (cheia, meia-lua, traço, vazia) e nome pro leitor de tela. "Ao vivo" pulsa, mas para com movimento reduzido.
 */
export function LiveIndicator({ status, label, className, children, ...rest }: LiveIndicatorProps) {
  const { messages } = useYds();
  const name = messages.presence[status];
  const dot = <span className={`yds-live__dot yds-live__dot--${status}`} aria-hidden="true" />;
  if (children) {
    return (
      <span {...rest} className={["yds-live-anchor", className].filter(Boolean).join(" ")}>
        {children}
        {dot}
        <span className="yds-visually-hidden">{name}</span>
      </span>
    );
  }
  return (
    <span {...rest} className={["yds-live", `yds-live--${status}`, className].filter(Boolean).join(" ")}>
      {dot}
      {label === false ? <span className="yds-visually-hidden">{name}</span> : <span className="yds-live__label">{label ?? name}</span>}
    </span>
  );
}
