import { useId, type ChangeEvent, type InputHTMLAttributes, type ReactNode, type Ref } from "react";

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> & {
  /** O que o switch liga e desliga. */
  children?: ReactNode;
  description?: ReactNode;
  onCheckedChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  ref?: Ref<HTMLInputElement>;
};

/** Liga e desliga na hora, sem botão de salvar. Por baixo é um checkbox com role="switch". */
export function Switch({ children, description, onCheckedChange, onChange, className, ref, ...rest }: SwitchProps) {
  const descId = useId();
  return (
    <label className={["yds-choice", "yds-switch", rest.disabled && "yds-choice--disabled", className].filter(Boolean).join(" ")}>
      <input
        {...rest}
        ref={ref}
        type="checkbox"
        role="switch"
        aria-describedby={[rest["aria-describedby"], description ? descId : undefined].filter(Boolean).join(" ") || undefined}
        className="yds-choice__input"
        onChange={(e) => { onChange?.(e); onCheckedChange?.(e.target.checked, e); }}
      />
      <span className="yds-switch__track" aria-hidden="true"><span className="yds-switch__thumb" /></span>
      {children || description ? (
        <span className="yds-choice__text">
          {children ? <span className="yds-choice__label">{children}</span> : null}
          {description ? <span id={descId} className="yds-choice__description">{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}
