import { useId, type FieldsetHTMLAttributes, type ReactNode } from "react";

export type FieldsetProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "children"> & {
  /** Título do grupo (vira o <legend>): "Endereço", "Privacidade". */
  legend: ReactNode;
  /** Esconde o título visualmente, mas o leitor de tela continua lendo. */
  legendHidden?: boolean;
  description?: ReactNode;
  /** Erro do grupo inteiro (ex.: "Escolha pelo menos uma opção"). */
  error?: ReactNode;
  children: ReactNode;
};

/**
 * Agrupa campos relacionados com um título. `disabled` desliga todos os campos de dentro de uma vez (nativo).
 * Pra um grupo de radios, prefira o RadioGroup, que já é um fieldset.
 */
export function Fieldset({ legend, legendHidden = false, description, error, className, children, ...rest }: FieldsetProps) {
  const id = useId();
  const descId = description ? `${id}-desc` : undefined;
  const errId = error ? `${id}-err` : undefined;
  return (
    <fieldset {...rest} aria-describedby={[descId, errId].filter(Boolean).join(" ") || undefined} aria-invalid={error ? true : undefined} className={["yds-fieldset", className].filter(Boolean).join(" ")}>
      <legend className={legendHidden ? "yds-visually-hidden" : "yds-fieldset__legend"}>{legend}</legend>
      {description ? <p id={descId} className="yds-fieldset__description">{description}</p> : null}
      <div className="yds-fieldset__fields">{children}</div>
      {error ? <p id={errId} className="yds-field__message yds-field__message--error" role="alert">{error}</p> : null}
    </fieldset>
  );
}
