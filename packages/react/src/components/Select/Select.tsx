import type { ReactNode, Ref, SelectHTMLAttributes } from "react";
import { useFieldControlProps } from "../Field/Field.js";
import { ChevronDownIcon } from "../../icons/internal.js";

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "multiple"> & {
  /** Opções. Ou passe <option> como filhos. */
  options?: SelectOption[];
  /** Texto quando nada foi escolhido. Vira uma opção vazia, não selecionável. */
  placeholder?: string;
  children?: ReactNode;
  ref?: Ref<HTMLSelectElement>;
};

/**
 * Seleção de uma opção, com o <select> nativo por baixo: funciona com teclado,
 * leitor de tela e abre a roda nativa do celular. Pra buscar entre muitas opções, use Combobox (v1).
 */
export function Select({ options, placeholder, children, className, ref, ...props }: SelectProps) {
  const control = useFieldControlProps(props);
  const hasValue = props.value !== undefined || props.defaultValue !== undefined;
  return (
    <div className={["yds-control", "yds-control--select", control["aria-invalid"] && "yds-control--invalid", control.disabled && "yds-control--disabled", className].filter(Boolean).join(" ")}>
      <select {...control} ref={ref} defaultValue={!hasValue && placeholder ? "" : props.defaultValue} className="yds-control__input yds-control__select">
        {placeholder ? <option value="" disabled>{placeholder}</option> : null}
        {options?.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>
        ))}
        {children}
      </select>
      <span className="yds-control__icon yds-control__chevron" aria-hidden="true"><ChevronDownIcon /></span>
    </div>
  );
}
