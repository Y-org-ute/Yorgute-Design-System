import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { Avatar } from "../Avatar/Avatar.js";
import { Button } from "../Button/Button.js";
import { CharacterCount } from "../CharacterCount/CharacterCount.js";

export type MentionOption = { handle: string; name?: string; avatarSrc?: string };

export type ComposerProps = {
  /** Rótulo do campo (visível ou só pro leitor): "Escrever um recado". */
  label: string;
  labelHidden?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Enviar (também com ⌘ Enter / Ctrl Enter). Pode ser assíncrono; o campo limpa no fim. */
  onSubmit?: (value: string) => void | Promise<void>;
  /** Pessoas pra @menção: lista fixa ou busca (pode ser assíncrona). */
  mentions?: MentionOption[] | ((query: string) => MentionOption[] | Promise<MentionOption[]>);
  /** Hashtags sugeridas: lista fixa ou busca. */
  hashtags?: string[] | ((query: string) => string[] | Promise<string[]>);
  maxLength?: number;
  placeholder?: string;
  submitLabel?: string;
  /** Avatar de quem escreve, ao lado do campo. */
  avatar?: ReactNode;
  /** Ações extras no rodapé (anexar foto, emoji). */
  tools?: ReactNode;
  disabled?: boolean;
  className?: string;
};

type Suggest = { sigil: "@" | "#"; start: number; query: string; items: (MentionOption | string)[] };
const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/**
 * Caixa de escrever post ou recado: cresce com o texto, sugere @pessoas e #hashtags enquanto digita
 * (setas escolhem, Enter ou Tab completam, Esc fecha), conta caracteres e envia com ⌘ Enter.
 */
export function Composer({ label, labelHidden = false, value, defaultValue = "", onValueChange, onSubmit, mentions, hashtags, maxLength, placeholder, submitLabel, avatar, tools, disabled = false, className }: ComposerProps) {
  const { messages } = useYds();
  const id = useId();
  const area = useRef<HTMLTextAreaElement>(null);
  const [own, setOwn] = useState(defaultValue);
  const text = value ?? own;
  const [sug, setSug] = useState<Suggest | null>(null);
  const [active, setActive] = useState(0);
  const [busy, setBusy] = useState(false);
  const over = maxLength !== undefined && [...text].length > maxLength;

  const set = (v: string) => { if (value === undefined) setOwn(v); onValueChange?.(v); };

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const look = async (v: string, caret: number) => {
    const before = v.slice(0, caret);
    const m = before.match(/(^|[\s(])([@#])([\p{L}\p{N}_]{0,40})$/u);
    if (!m) { setSug(null); return; }
    const sigil = m[2] as "@" | "#";
    const query = m[3];
    const start = caret - query.length - 1;
    const source = sigil === "@" ? mentions : hashtags;
    if (!source) { setSug(null); return; }
    const q = fold(query);
    let items: (MentionOption | string)[];
    if (typeof source === "function") items = await source(query);
    else if (sigil === "@") items = (source as MentionOption[]).filter((p) => fold(p.handle).startsWith(q) || fold(p.name ?? "").split(/\s+/).some((w) => w.startsWith(q)));
    else items = (source as string[]).filter((t) => fold(t).startsWith(q));
    items = items.slice(0, 6);
    setSug(items.length ? { sigil, start, query, items } : null);
    setActive(0);
  };

  const pick = (item: MentionOption | string) => {
    if (!sug || !area.current) return;
    const word = typeof item === "string" ? item : item.handle;
    const end = sug.start + 1 + sug.query.length;
    const next = `${text.slice(0, sug.start)}${sug.sigil}${word} ${text.slice(end)}`;
    set(next);
    setSug(null);
    const caret = sug.start + word.length + 2;
    requestAnimationFrame(() => { area.current?.setSelectionRange(caret, caret); area.current?.focus(); });
  };

  const submit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!onSubmit || !text.trim() || over || busy) return;
    setBusy(true);
    try { await onSubmit(text); set(""); } finally { setBusy(false); }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (sug) {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % sug.items.length); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + sug.items.length) % sug.items.length); return; }
      if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); pick(sug.items[active]); return; }
      if (e.key === "Escape") { e.preventDefault(); setSug(null); return; }
    }
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); void submit(); }
  };

  const listId = `${id}-sug`;
  const optId = (i: number) => `${id}-opt-${i}`;
  return (
    <form className={["yds-composer", className].filter(Boolean).join(" ")} onSubmit={submit}>
      {avatar ? <div className="yds-composer__avatar">{avatar}</div> : null}
      <div className="yds-composer__main">
        <label htmlFor={`${id}-input`} className={labelHidden ? "yds-visually-hidden" : "yds-field__label"}>{label}</label>
        <div className={["yds-composer__box", over && "yds-composer__box--over"].filter(Boolean).join(" ")}>
          <textarea
            ref={area}
            id={`${id}-input`}
            className="yds-composer__input"
            rows={2}
            value={text}
            placeholder={placeholder}
            disabled={disabled}
            role="combobox"
            aria-expanded={Boolean(sug)}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={sug ? optId(active) : undefined}
            aria-describedby={maxLength !== undefined ? `${id}-count` : undefined}
            aria-invalid={over || undefined}
            onChange={(e) => { set(e.target.value); void look(e.target.value, e.target.selectionStart); }}
            onKeyDown={onKeyDown}
            onBlur={() => setTimeout(() => setSug(null), 120)}
          />
          <ul id={listId} role="listbox" aria-label={messages.suggestions} className="yds-composer__suggestions" hidden={!sug}>
            {sug?.items.map((it, i) => (
              <li
                key={typeof it === "string" ? it : it.handle}
                id={optId(i)}
                role="option"
                aria-selected={i === active}
                className="yds-composer__option"
                onMouseDown={(e) => { e.preventDefault(); pick(it); }}
                onMouseMove={() => setActive(i)}
              >
                {typeof it === "string" ? (
                  <span className="yds-composer__tag">#{it}</span>
                ) : (
                  <>
                    <Avatar name={it.name ?? it.handle} src={it.avatarSrc} size="sm" decorative />
                    <span className="yds-composer__who"><strong>{it.name ?? `@${it.handle}`}</strong>{it.name ? <span>@{it.handle}</span> : null}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="yds-composer__footer">
          <div className="yds-composer__tools">{tools}</div>
          {maxLength !== undefined ? <CharacterCount id={`${id}-count`} value={text} max={maxLength} /> : null}
          {onSubmit ? <Button type="submit" loading={busy} disabled={disabled || !text.trim() || over}>{submitLabel ?? messages.send}</Button> : null}
        </div>
      </div>
    </form>
  );
}
