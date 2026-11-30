import { useEffect, useId, useRef, type ChangeEvent, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { CheckIcon, MinusIcon } from "../../icons/internal.js";
import { mergeRefs } from "../../utils/refs.js";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> & {
  /** Texto ao lado da caixinha. */
  children?: ReactNode;
  /** Linha de apoio abaixo do texto. */
  description?: ReactNode;
  /** Estado "alguns marcados" (ex.: selecionar todos). */
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  ref?: Ref<HTMLInputElement>;
};

/** Caixa de seleção com o <input type="checkbox"> nativo por baixo. Junta CheckboxControl + CheckboxOption. */
export function Checkbox({ children, description, indeterminate = false, onCheckedChange, onChange, className, ref, ...rest }: CheckboxProps) {
  const inner = useRef<HTMLInputElement>(null);
  const descId = useId();
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return (
    <label className={["yds-choice", rest.disabled && "yds-choice--disabled", className].filter(Boolean).join(" ")}>
      <input
        {...rest}
        ref={mergeRefs(inner, ref)}
        type="checkbox"
        aria-checked={indeterminate ? "mixed" : undefined}
        aria-describedby={[rest["aria-describedby"], description ? descId : undefined].filter(Boolean).join(" ") || undefined}
        className="yds-choice__input"
        onChange={(e) => { onChange?.(e); onCheckedChange?.(e.target.checked, e); }}
      />
      <span className="yds-choice__box yds-choice__box--checkbox" aria-hidden="true">
        <span className="yds-choice__mark yds-choice__mark--check"><CheckIcon /></span>
        <span className="yds-choice__mark yds-choice__mark--mixed"><MinusIcon /></span>
      </span>
      {children || description ? (
        <span className="yds-choice__text">
          {children ? <span className="yds-choice__label">{children}</span> : null}
          {description ? <span id={descId} className="yds-choice__description">{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}
