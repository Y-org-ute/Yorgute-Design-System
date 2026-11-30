import type { InputHTMLAttributes, Ref } from "react";
import { useFieldControlProps } from "../Field/Field.js";
import { CalendarIcon, ClockIcon } from "../../icons/internal.js";

export type DatePickerProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
  /** `date` (padrão), `time`, `datetime-local` ou `month`. */
  kind?: "date" | "time" | "datetime-local" | "month";
  ref?: Ref<HTMLInputElement>;
};

/**
 * Data e hora com o seletor nativo do sistema: no celular abre a roleta do próprio aparelho,
 * no computador dá pra digitar. Valor sempre em ISO (2026-11-30), `min` e `max` limitam.
 */
export function DatePicker({ kind = "date", className, ref, ...props }: DatePickerProps) {
  const control = useFieldControlProps(props);
  return (
    <div className={["yds-control", "yds-date", control["aria-invalid"] && "yds-control--invalid", control.disabled && "yds-control--disabled", className].filter(Boolean).join(" ")}>
      <span className="yds-control__icon" aria-hidden="true">{kind === "time" ? <ClockIcon /> : <CalendarIcon />}</span>
      <input {...control} ref={ref} type={kind} className="yds-control__input yds-date__input" />
    </div>
  );
}
