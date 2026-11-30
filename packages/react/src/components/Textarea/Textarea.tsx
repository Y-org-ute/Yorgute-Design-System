import { useId, useState, type ChangeEvent, type KeyboardEvent, type Ref, type TextareaHTMLAttributes } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { useFieldControlProps } from "../Field/Field.js";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  /** Mostra o contador quando há maxLength. Padrão: true. */
  showCount?: boolean;
  /** Cresce com o texto até maxRows. Padrão: true. */
  autoGrow?: boolean;
  /** Linhas máximas antes de rolar. Padrão: 8. */
  maxRows?: number;
  blurOnEscape?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
};

/** Campo de várias linhas, que cresce com o texto e conta caracteres quando há limite. */
export function Textarea({ showCount = true, autoGrow = true, maxRows = 8, rows = 3, blurOnEscape = true, className, ref, onChange, onKeyDown, style, ...props }: TextareaProps) {
  const { messages } = useYds();
  const control = useFieldControlProps(props);
  const countId = useId();
  const initial = String(props.value ?? props.defaultValue ?? "");
  const [length, setLength] = useState(initial.length);
  const used = props.value !== undefined ? String(props.value).length : length;
  const max = props.maxLength;
  const counted = showCount && typeof max === "number";

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setLength(e.target.value.length);
    onChange?.(e);
  };
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(e);
    if (!e.defaultPrevented && blurOnEscape && e.key === "Escape") e.currentTarget.blur();
  };

  return (
    <div className={["yds-control", "yds-control--multiline", control["aria-invalid"] && "yds-control--invalid", control.disabled && "yds-control--disabled", className].filter(Boolean).join(" ")}>
      <textarea
        {...control}
        ref={ref}
        rows={rows}
        aria-describedby={[control["aria-describedby"], counted ? countId : undefined].filter(Boolean).join(" ") || undefined}
        className={["yds-control__input", "yds-control__textarea", autoGrow && "yds-control__textarea--grow"].filter(Boolean).join(" ")}
        style={{ ...style, ["--yds-textarea-max-rows" as string]: maxRows }}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      {counted ? (
        <span id={countId} className={["yds-control__count", used >= max! && "yds-control__count--limit"].filter(Boolean).join(" ")} aria-live="polite">
          <span aria-hidden="true">{used}/{max}</span>
          <span className="yds-visually-hidden">{messages.characterCount(used, max!)}</span>
        </span>
      ) : null}
    </div>
  );
}
