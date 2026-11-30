import { createContext, useContext, useId, type HTMLAttributes, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

type FieldContextValue = {
  controlId: string;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
};

const FieldContext = createContext<FieldContextValue | null>(null);

/** Lê o Field em volta, se houver. Os campos usam isso pra ligar rótulo, ajuda e erro sozinhos. */
export function useField() {
  return useContext(FieldContext);
}

export type FieldProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** Rótulo visível do campo. Obrigatório: campo sem rótulo não é acessível. */
  label: ReactNode;
  /** Texto de ajuda abaixo do campo. */
  description?: ReactNode;
  /** Mensagem de erro. Quando existe, o campo fica inválido e o erro é anunciado. */
  error?: ReactNode;
  /** Mensagem de sucesso (ex.: "Esse @ está livre"). Ignorada se houver erro. */
  success?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  /** Id do controle. Se não vier, o Field cria um. */
  id?: string;
  children: ReactNode;
};

/**
 * Rótulo + campo + ajuda + erro, já ligados por id e aria.
 * Envolva TextInput, Textarea ou Select: eles herdam id, aria-describedby,
 * aria-invalid, required e disabled sem você passar nada.
 */
export function Field({ label, description, error, success, required = false, disabled = false, id, className, children, ...rest }: FieldProps) {
  const { messages } = useYds();
  const auto = useId();
  const controlId = id ?? `yds-field-${auto}`;
  const descId = description ? `${controlId}-desc` : undefined;
  const msgId = error || success ? `${controlId}-msg` : undefined;
  const invalid = Boolean(error);
  const describedBy = [descId, msgId].filter(Boolean).join(" ") || undefined;

  return (
    <FieldContext.Provider value={{ controlId, describedBy, invalid, required, disabled }}>
      <div {...rest} className={["yds-field", disabled && "yds-field--disabled", className].filter(Boolean).join(" ")}>
        <label className="yds-field__label" htmlFor={controlId}>
          {label}
          {required ? (
            <>
              <span className="yds-field__required" aria-hidden="true">*</span>
              <span className="yds-visually-hidden"> ({messages.required})</span>
            </>
          ) : null}
        </label>
        {children}
        {description ? <p id={descId} className="yds-field__description">{description}</p> : null}
        {error ? (
          <p id={msgId} className="yds-field__message yds-field__message--error" role="alert">{error}</p>
        ) : success ? (
          <p id={msgId} className="yds-field__message yds-field__message--success">{success}</p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}

/** Junta as props de acessibilidade do Field com as que vieram direto no controle. */
export function useFieldControlProps<T extends { id?: string; "aria-describedby"?: string; "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling"; required?: boolean; disabled?: boolean }>(props: T) {
  const field = useField();
  if (!field) return props;
  return {
    ...props,
    id: props.id ?? field.controlId,
    "aria-describedby": [field.describedBy, props["aria-describedby"]].filter(Boolean).join(" ") || undefined,
    "aria-invalid": props["aria-invalid"] ?? (field.invalid || undefined),
    required: props.required ?? (field.required || undefined),
    disabled: props.disabled ?? (field.disabled || undefined),
  };
}
