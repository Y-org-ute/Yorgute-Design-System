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

/** A espiral do Yorgute (o uzumaki da discada), num traço só, em 24×24. */
const UZUMAKI = "M11.63 12.38 C11.83 12.38 12.02 12.45 12.16 12.59 C12.3 12.73 12.38 12.93 12.38 13.13 C12.38 13.53 12.22 13.91 11.94 14.19 C11.66 14.47 11.28 14.63 10.88 14.63 C10.28 14.63 9.7 14.39 9.28 13.97 C8.86 13.55 8.63 12.98 8.63 12.38 C8.63 11.58 8.94 10.81 9.5 10.25 C10.06 9.69 10.83 9.38 11.63 9.38 C12.62 9.38 13.58 9.77 14.28 10.47 C14.98 11.17 15.38 12.14 15.38 13.13 C15.38 14.32 14.9 15.47 14.06 16.31 C13.22 17.15 12.07 17.63 10.88 17.63 C9.49 17.63 8.14 17.07 7.16 16.09 C6.18 15.11 5.63 13.77 5.63 12.38 C5.63 10.79 6.25 9.26 7.38 8.13 C8.51 7 10.04 6.38 11.63 6.38 C13.42 6.38 15.13 7.08 16.4 8.35 C17.67 9.62 18.38 11.34 18.38 13.13 C18.38 14.11 18.18 15.09 17.8 16 C17.42 16.91 16.88 17.73 16.18 18.43 C15.48 19.13 14.66 19.67 13.75 20.05 C12.84 20.43 11.86 20.63 10.88 20.63 C8.69 20.63 6.59 19.76 5.04 18.21 C3.49 16.66 2.63 14.57 2.63 12.38 C2.63 9.99 3.57 7.69 5.26 6 C6.95 4.31 9.24 3.38 11.63 3.38 C12.91 3.38 14.18 3.63 15.36 4.12 C16.54 4.61 17.61 5.32 18.52 6.23 C19.43 7.14 20.14 8.21 20.63 9.39 C21.12 10.57 21.38 11.85 21.38 13.13";

/**
 * O uzumaki do Yorgute sendo desenhado e desdesenhado em vaivém, pra espera curta e sem medida.
 * Se dá pra medir, use ProgressBar; se é conteúdo chegando, Skeleton. Com movimento reduzido, a espiral fica parada inteira.
 * Antes chamava UzumakiLoading.
 */
export function Spinner({ size = "md", label, decorative = false, className, ...rest }: SpinnerProps) {
  const { messages } = useYds();
  return (
    <span {...rest} role={decorative ? undefined : "status"} aria-hidden={decorative || undefined} className={["yds-spinner", `yds-spinner--${size}`, className].filter(Boolean).join(" ")}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path className="yds-spinner__uzumaki" pathLength={100} d={UZUMAKI} />
      </svg>
      {decorative ? null : <span className="yds-visually-hidden">{label ?? messages.loading}</span>}
    </span>
  );
}
