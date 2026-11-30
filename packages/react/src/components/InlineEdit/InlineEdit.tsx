import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { PencilIcon } from "../../icons/internal.js";
import { Button } from "../Button/Button.js";

export type InlineEditProps = {
  value: string;
  /** Salva. Pode ser assíncrono; devolva uma mensagem pra mostrar erro e continuar editando. */
  onSave: (value: string) => void | string | Promise<void | string>;
  /** O que está sendo editado ("Nome do espaço"): nome do campo e do botão de editar. */
  label: string;
  /** Texto quando está vazio. */
  placeholder?: ReactNode;
  maxLength?: number;
  /** Mostra o texto com este visual (ex.: um Heading). Padrão: texto corrido. */
  renderValue?: (value: string) => ReactNode;
  className?: string;
};

/**
 * Texto que vira campo ali mesmo: lápis pra editar, Enter salva, Esc desiste, e o foco volta pro lápis.
 * Pra formulário com vários campos, use Field normal.
 */
export function InlineEdit({ value, onSave, label, placeholder, maxLength, renderValue, className }: InlineEditProps) {
  const { messages } = useYds();
  const id = useId();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const editBtn = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);

  useEffect(() => { if (editing) { input.current?.focus(); input.current?.select(); } }, [editing]);
  useEffect(() => { if (!editing && returnFocus.current) { returnFocus.current = false; editBtn.current?.focus(); } }, [editing]);

  const open = () => { setDraft(value); setError(null); setEditing(true); };
  const close = () => { returnFocus.current = true; setEditing(false); };
  const save = async () => {
    if (draft === value) { close(); return; }
    setBusy(true);
    try {
      const res = await onSave(draft);
      if (typeof res === "string" && res) setError(res);
      else close();
    } finally { setBusy(false); }
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") { e.preventDefault(); void save(); }
    if (e.key === "Escape") { e.preventDefault(); close(); }
  };

  if (!editing) {
    return (
      <span className={["yds-inline-edit", className].filter(Boolean).join(" ")}>
        <span className={value ? "yds-inline-edit__value" : "yds-inline-edit__value yds-inline-edit__value--empty"}>{value ? (renderValue ? renderValue(value) : value) : placeholder}</span>
        <button ref={editBtn} type="button" className="yds-inline-edit__edit" aria-label={`${messages.edit}: ${label}`} onClick={open}><PencilIcon /></button>
      </span>
    );
  }
  return (
    <span className={["yds-inline-edit", "yds-inline-edit--editing", className].filter(Boolean).join(" ")}>
      <label htmlFor={`${id}-in`} className="yds-visually-hidden">{label}</label>
      <span className={["yds-control", error && "yds-control--invalid"].filter(Boolean).join(" ")}>
        <input ref={input} id={`${id}-in`} className="yds-control__input" value={draft} maxLength={maxLength} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} onChange={(e) => setDraft(e.target.value)} onKeyDown={onKeyDown} />
      </span>
      <span className="yds-inline-edit__actions">
        <Button variant="ghost" onClick={close} disabled={busy}>{messages.cancel}</Button>
        <Button onClick={() => void save()} loading={busy}>{messages.save}</Button>
      </span>
      {error ? <span id={`${id}-err`} className="yds-field__message yds-field__message--error" role="alert">{error}</span> : null}
    </span>
  );
}
