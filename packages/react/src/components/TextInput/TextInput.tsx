import { useRef, useState, type ChangeEvent, type InputHTMLAttributes, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { useFieldControlProps } from "../Field/Field.js";
import { EraserIcon } from "../../icons/internal.js";
import { mergeRefs, setNativeValue } from "../../utils/refs.js";

export type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  /** Ícone no começo do campo (ex.: lupa). Decorativo. */
  startIcon?: ReactNode;
  /** Ícone ou conteúdo no fim do campo. */
  endIcon?: ReactNode;
  /** Botão no fim do campo (ex.: mostrar senha). Diferente do endIcon, continua acessível ao teclado e ao leitor de tela. */
  endAction?: ReactNode;
  /** Mostra a borracha pra apagar quando há texto. Padrão: true. */
  clearable?: boolean;
  onClear?: () => void;
  /** Esc tira o foco do campo (regra do Yorgute). Padrão: true. */
  blurOnEscape?: boolean;
  ref?: Ref<HTMLInputElement>;
};

/** Campo de texto de uma linha. Dentro de um Field, herda rótulo, ajuda e erro. */
export function TextInput({ startIcon, endIcon, endAction, clearable = true, onClear, blurOnEscape = true, className, ref, onChange, onKeyDown, type = "text", ...props }: TextInputProps) {
  const { messages } = useYds();
  const control = useFieldControlProps(props);
  const inner = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState(Boolean(props.defaultValue));
  const filled = props.value !== undefined ? String(props.value).length > 0 : typed;
  const canClear = clearable && filled && !control.disabled && !props.readOnly;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTyped(e.target.value.length > 0);
    onChange?.(e);
  };
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (!e.defaultPrevented && blurOnEscape && e.key === "Escape") e.currentTarget.blur();
  };
  const clear = () => {
    const el = inner.current;
    if (el) {
      setNativeValue(el, "");
      el.focus();
    }
    onClear?.();
  };

  return (
    <div className={["yds-control", control["aria-invalid"] && "yds-control--invalid", control.disabled && "yds-control--disabled", className].filter(Boolean).join(" ")}>
      {startIcon ? <span className="yds-control__icon" aria-hidden="true">{startIcon}</span> : null}
      <input {...control} ref={mergeRefs(inner, ref)} type={type} className="yds-control__input" onChange={handleChange} onKeyDown={handleKeyDown} />
      {canClear ? (
        <button type="button" className="yds-control__clear" aria-label={messages.clear} onClick={clear}>
          <EraserIcon />
        </button>
      ) : null}
      {endIcon ? <span className="yds-control__icon" aria-hidden="true">{endIcon}</span> : null}
      {endAction ? <span className="yds-control__action">{endAction}</span> : null}
    </div>
  );
}
