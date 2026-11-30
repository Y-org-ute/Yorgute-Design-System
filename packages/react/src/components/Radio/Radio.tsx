import { createContext, useContext, useId, useState, type ChangeEvent, type FieldsetHTMLAttributes, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { useYds } from "../../provider/YdsProvider.js";

type RadioGroupContextValue = {
  name: string;
  value: string | undefined;
  setValue: (v: string, e: ChangeEvent<HTMLInputElement>) => void;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
  describedBy: string | undefined;
};
const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export type RadioGroupProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> & {
  /** Pergunta do grupo (vira o <legend>). */
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  /** `vertical` (padrão) ou `horizontal`. */
  orientation?: "vertical" | "horizontal";
  required?: boolean;
  children: ReactNode;
};

/** Grupo de opções onde só uma pode ser escolhida. Setas do teclado navegam entre elas (nativo). */
export function RadioGroup({ label, description, error, name, value, defaultValue, onValueChange, orientation = "vertical", required = false, disabled = false, className, children, ...rest }: RadioGroupProps) {
  const { messages } = useYds();
  const auto = useId();
  const groupName = name ?? `yds-radio-${auto}`;
  const [inner, setInner] = useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const descId = description ? `${groupName}-desc` : undefined;
  const errId = error ? `${groupName}-err` : undefined;
  const describedBy = [descId, errId].filter(Boolean).join(" ") || undefined;
  const setValue = (v: string, e: ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v, e);
  };
  return (
    <RadioGroupContext.Provider value={{ name: groupName, value: current, setValue, disabled, required, invalid: Boolean(error), describedBy }}>
      <fieldset {...rest} disabled={disabled} aria-describedby={describedBy} className={["yds-radio-group", `yds-radio-group--${orientation}`, className].filter(Boolean).join(" ")}>
        <legend className="yds-field__label">
          {label}
          {required ? (<><span className="yds-field__required" aria-hidden="true">*</span><span className="yds-visually-hidden"> ({messages.required})</span></>) : null}
        </legend>
        {description ? <p id={descId} className="yds-field__description">{description}</p> : null}
        <div className="yds-radio-group__options">{children}</div>
        {error ? <p id={errId} className="yds-field__message yds-field__message--error" role="alert">{error}</p> : null}
      </fieldset>
    </RadioGroupContext.Provider>
  );
}

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children" | "value"> & {
  value: string;
  children?: ReactNode;
  description?: ReactNode;
  ref?: Ref<HTMLInputElement>;
};

/** Uma opção do RadioGroup. Junta RadioControl + RadioOption. */
export function Radio({ value, children, description, className, ref, onChange, ...rest }: RadioProps) {
  const group = useContext(RadioGroupContext);
  const descId = useId();
  const checked = group ? group.value === value : rest.checked;
  const disabled = rest.disabled ?? group?.disabled;
  return (
    <label className={["yds-choice", disabled && "yds-choice--disabled", className].filter(Boolean).join(" ")}>
      <input
        {...rest}
        ref={ref}
        type="radio"
        value={value}
        name={group?.name ?? rest.name}
        checked={group ? checked : rest.checked}
        required={group?.required || rest.required}
        disabled={disabled}
        aria-invalid={group?.invalid || undefined}
        aria-describedby={[description ? descId : undefined, rest["aria-describedby"]].filter(Boolean).join(" ") || undefined}
        className="yds-choice__input"
        onChange={(e) => { onChange?.(e); group?.setValue(value, e); }}
      />
      <span className="yds-choice__box yds-choice__box--radio" aria-hidden="true"><span className="yds-choice__dot" /></span>
      {children || description ? (
        <span className="yds-choice__text">
          {children ? <span className="yds-choice__label">{children}</span> : null}
          {description ? <span id={descId} className="yds-choice__description">{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}
