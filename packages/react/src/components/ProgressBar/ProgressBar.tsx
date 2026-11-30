import { Progress } from "@base-ui/react/progress";
import type { ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type ProgressBarProps = {
  /** Valor atual. `null` = não sei quanto falta (barra andando sem parar). */
  value: number | null;
  min?: number;
  max?: number;
  /** O que está carregando: "Enviando foto". Sem label visível, ainda é lido como "Progresso". */
  label?: ReactNode;
  /** Mostra o número (ex.: 40%) à direita do rótulo. */
  showValue?: boolean;
  /** Formato do número. Padrão: porcentagem. */
  format?: Intl.NumberFormatOptions;
  tone?: "primary" | "success" | "danger";
  className?: string;
};

/** Barra de progresso de uma tarefa (envio, cadastro em passos). Pra espera curta sem medida, use Spinner. */
export function ProgressBar({ value, min = 0, max = 100, label, showValue = false, format, tone = "primary", className }: ProgressBarProps) {
  const { locale, messages } = useYds();
  return (
    <Progress.Root
      value={value}
      min={min}
      max={max}
      locale={locale}
      format={format}
      aria-label={label ? undefined : messages.progress}
      className={["yds-progress", `yds-progress--${tone}`, className].filter(Boolean).join(" ")}
    >
      {label || showValue ? (
        <div className="yds-progress__head">
          {label ? <Progress.Label className="yds-progress__label">{label}</Progress.Label> : <span />}
          {showValue && value !== null ? <Progress.Value className="yds-progress__value" /> : null}
        </div>
      ) : null}
      <Progress.Track className="yds-progress__track">
        <Progress.Indicator className="yds-progress__indicator" />
      </Progress.Track>
    </Progress.Root>
  );
}
