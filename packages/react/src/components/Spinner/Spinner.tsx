import type { HTMLAttributes } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type SpinnerProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  /** `sm` 16 · `md` 24 (padrão) · `lg` 40. */
  size?: "sm" | "md" | "lg";
  /** O que está carregando, pro leitor de tela. Padrão: "Carregando". */
  label?: string;
  /** Dentro de um botão ou região que já anuncia o carregamento, deixe true pra não falar duas vezes. */
  decorative?: boolean;
};

/** Rodinha de carregamento pra espera curta e sem medida. Se dá pra medir, use ProgressBar; se é conteúdo chegando, Skeleton. */
export function Spinner({ size = "md", label, decorative = false, className, ...rest }: SpinnerProps) {
  const { messages } = useYds();
  return (
    <span {...rest} role={decorative ? undefined : "status"} aria-hidden={decorative || undefined} className={["yds-spinner", `yds-spinner--${size}`, className].filter(Boolean).join(" ")}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle className="yds-spinner__track" cx="12" cy="12" r="9" />
        <circle className="yds-spinner__arc" cx="12" cy="12" r="9" />
      </svg>
      {decorative ? null : <span className="yds-visually-hidden">{label ?? messages.loading}</span>}
    </span>
  );
}
