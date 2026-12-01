import { useRef, type InputHTMLAttributes, type Ref } from "react";
import { useYds } from "../../provider/YdsProvider.js";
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
  const { messages } = useYds();
  const input = useRef<HTMLInputElement | null>(null);
  const setRef = (el: HTMLInputElement | null) => {
    input.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) (ref as { current: HTMLInputElement | null }).current = el;
  };
  const open = () => {
    const el = input.current;
    if (!el || el.disabled || el.readOnly) return;
    try { el.showPicker(); } catch { el.focus(); }
  };
  return (
    <div className={["yds-control", "yds-date", control["aria-invalid"] && "yds-control--invalid", control.disabled && "yds-control--disabled", className].filter(Boolean).join(" ")}>
      {/* O ícone é o botão do seletor: o do navegador fica escondido pra não aparecerem dois. Fora do Tab: no teclado, digita ou usa o atalho do sistema. */}
      <button type="button" className="yds-control__icon yds-date__trigger" tabIndex={-1} aria-label={messages.openPicker} disabled={control.disabled} onClick={open}>
        {kind === "time" ? <ClockIcon /> : <CalendarIcon />}
      </button>
      <input {...control} ref={setRef} type={kind} className="yds-control__input yds-date__input" />
    </div>
  );
}
