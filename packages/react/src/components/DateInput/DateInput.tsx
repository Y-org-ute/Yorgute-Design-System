import { useId, useState, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type DateInputProps = {
  /** Pergunta do grupo: "Data de nascimento". */
  legend: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  /** Data em ISO (2000-05-31). Vazio se incompleta. */
  value?: string;
  defaultValue?: string;
  /** Recebe a data em ISO quando os 3 campos formam uma data válida, ou "" se não. */
  onValueChange?: (iso: string) => void;
  /** Prefixo dos ids e names: gera `${name}-dia`, `${name}-mes`, `${name}-ano`. */
  name?: string;
  required?: boolean;
  disabled?: boolean;
  /** `bday` liga o preenchimento automático de aniversário. */
  autoComplete?: "bday" | "off";
};

const split = (iso?: string) => {
  const m = iso?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? { y: m[1], m: String(Number(m[2])), d: String(Number(m[3])) } : { y: "", m: "", d: "" };
};
const toIso = (d: string, m: string, y: string) => {
  const dd = Number(d), mm = Number(m), yy = Number(y);
  if (!dd || !mm || y.length !== 4) return "";
  const date = new Date(Date.UTC(yy, mm - 1, dd));
  if (date.getUTCMonth() !== mm - 1 || date.getUTCDate() !== dd) return "";
  return `${y}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
};

/**
 * Data em três campos (dia, mês, ano), pra data que a pessoa já sabe de cor: aniversário, validade.
 * Mais rápido que calendário e funciona com qualquer teclado. Pra escolher uma data perto, use DatePicker.
 */
export function DateInput({ legend, description, error, value, defaultValue, onValueChange, name, required, disabled, autoComplete = "off" }: DateInputProps) {
  const { messages, locale } = useYds();
  const auto = useId();
  const base = name ?? `yds-date-${auto}`;
  const [parts, setParts] = useState(() => split(value ?? defaultValue));
  const shown = value !== undefined ? { ...split(value), ...(toIso(parts.d, parts.m, parts.y) === value ? parts : {}) } : parts;
  const update = (k: "d" | "m" | "y", v: string) => {
    const next = { ...shown, [k]: v.replace(/\D/g, "") };
    setParts(next);
    onValueChange?.(toIso(next.d, next.m, next.y));
  };
  const descId = description ? `${base}-desc` : undefined;
  const errId = error ? `${base}-err` : undefined;
  const describedBy = [descId, errId].filter(Boolean).join(" ") || undefined;
  // Ordem dos campos segue o idioma: dia/mês/ano no Brasil e na Espanha, mês/dia/ano em inglês dos EUA.
  const order: ("d" | "m" | "y")[] = locale === "en" ? ["m", "d", "y"] : ["d", "m", "y"];
  const meta = {
    d: { label: messages.day, id: `${base}-dia`, max: 2, ac: autoComplete === "bday" ? "bday-day" : "off" },
    m: { label: messages.month, id: `${base}-mes`, max: 2, ac: autoComplete === "bday" ? "bday-month" : "off" },
    y: { label: messages.year, id: `${base}-ano`, max: 4, ac: autoComplete === "bday" ? "bday-year" : "off" },
  };
  return (
    <fieldset className="yds-date-input" aria-describedby={describedBy} disabled={disabled}>
      <legend className="yds-field__label">{legend}</legend>
      {description ? <p id={descId} className="yds-field__description">{description}</p> : null}
      <div className="yds-date-input__fields">
        {order.map((k) => (
          <div key={k} className={`yds-date-input__item yds-date-input__item--${k}`}>
            <label className="yds-date-input__label" htmlFor={meta[k].id}>{meta[k].label}</label>
            <div className={["yds-control", error && "yds-control--invalid", disabled && "yds-control--disabled"].filter(Boolean).join(" ")}>
              <input
                id={meta[k].id}
                name={meta[k].id}
                className="yds-control__input yds-date-input__input"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={meta[k].max}
                autoComplete={meta[k].ac}
                required={required}
                aria-invalid={error ? true : undefined}
                value={shown[k]}
                onChange={(e) => update(k, e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>
      {error ? <p id={errId} className="yds-field__message yds-field__message--error" role="alert">{error}</p> : null}
    </fieldset>
  );
}
