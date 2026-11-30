import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useYds, usePortalContainer } from "../../provider/YdsProvider.js";
import { SearchIcon } from "../../icons/internal.js";
import { Kbd } from "../Kbd/Kbd.js";

export type Command = {
  id: string;
  label: string;
  /** Agrupa na lista ("Páginas", "Ações"). */
  group?: string;
  /** Outras palavras que acham este comando ("config" acha "Ajustes"). */
  keywords?: string[];
  icon?: ReactNode;
  /** Atalho mostrado à direita, só visual: ["⌘", "N"]. */
  shortcut?: string[];
  /** Vira link (abre a página). */
  href?: string;
  onSelect?: () => void;
};

export type CommandPaletteProps = {
  commands: Command[];
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Abre com ⌘K (Mac) ou Ctrl+K. Padrão: true. */
  hotkey?: boolean;
  placeholder?: string;
};

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/**
 * Paleta de comandos (⌘K): uma busca que leva a qualquer página ou ação. Setas escolhem, Enter executa,
 * Esc fecha. Busca sem acento ("acao" acha "Ação"). É atalho: tudo aqui também precisa estar na interface.
 */
export function CommandPalette({ commands, open, onOpenChange, hotkey = true, placeholder }: CommandPaletteProps) {
  const { messages } = useYds();
  const portal = usePortalContainer();
  const id = useId();
  const [own, setOwn] = useState(false);
  const isOpen = open ?? own;
  const setOpen = (v: boolean) => { if (open === undefined) setOwn(v); onOpenChange?.(v); };
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(!isOpen); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });
  useEffect(() => { if (isOpen) { setQuery(""); setActive(0); } }, [isOpen]);

  const results = useMemo(() => {
    const q = fold(query.trim());
    if (!q) return commands;
    const scored = commands
      .map((c) => {
        const label = fold(c.label);
        const extra = (c.keywords ?? []).map(fold).join(" ");
        const score = label.startsWith(q) ? 0 : label.includes(q) ? 1 : extra.includes(q) ? 2 : -1;
        return { c, score };
      })
      .filter((x) => x.score >= 0);
    return scored.sort((a, b) => a.score - b.score).map((x) => x.c);
  }, [commands, query]);

  const groups = useMemo(() => {
    const map = new Map<string, Command[]>();
    for (const c of results) { const g = c.group ?? ""; map.set(g, [...(map.get(g) ?? []), c]); }
    return [...map.entries()];
  }, [results]);
  const flat = groups.flatMap(([, cs]) => cs);
  const optionId = (i: number) => `${id}-opt-${i}`;

  useEffect(() => {
    list.current?.querySelector(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (c: Command | undefined) => {
    if (!c) return;
    setOpen(false);
    if (c.onSelect) c.onSelect();
    else if (c.href) window.location.assign(c.href);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(flat.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home" && e.ctrlKey) { e.preventDefault(); setActive(0); }
    else if (e.key === "End" && e.ctrlKey) { e.preventDefault(); setActive(flat.length - 1); }
    else if (e.key === "Enter") { e.preventDefault(); run(flat[active]); }
  };

  let index = -1;
  return (
    <BaseDialog.Root open={isOpen} onOpenChange={(v) => setOpen(v)}>
      <BaseDialog.Portal container={portal}>
        <BaseDialog.Backdrop className="yds-dialog__backdrop" />
        <BaseDialog.Viewport className="yds-dialog__viewport yds-command__viewport">
          <BaseDialog.Popup className="yds-dialog yds-command" aria-label={messages.commandPalette}>
            <BaseDialog.Title className="yds-visually-hidden">{messages.commandPalette}</BaseDialog.Title>
            <div className="yds-command__search">
              <span className="yds-command__icon" aria-hidden="true"><SearchIcon /></span>
              <input
                className="yds-command__input"
                role="combobox"
                aria-expanded="true"
                aria-controls={`${id}-list`}
                aria-activedescendant={flat.length ? optionId(active) : undefined}
                aria-autocomplete="list"
                aria-label={placeholder ?? messages.commandPlaceholder}
                placeholder={placeholder ?? messages.commandPlaceholder}
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                onKeyDown={onKeyDown}
              />
              <Kbd>Esc</Kbd>
            </div>
            <div ref={list} id={`${id}-list`} role="listbox" aria-label={messages.commandPalette} className="yds-command__list">
              {flat.length === 0 ? <p className="yds-command__empty" role="status">{messages.noResults}</p> : null}
              {groups.map(([g, cs], gi) => (
                <div key={g || gi} role="group" aria-labelledby={g ? `${id}-g${gi}` : undefined} className="yds-command__group">
                  {g ? <p id={`${id}-g${gi}`} className="yds-command__group-label" role="presentation">{g}</p> : null}
                  {cs.map((c) => {
                    index++;
                    const i = index;
                    return (
                      <div
                        key={c.id}
                        id={optionId(i)}
                        role="option"
                        aria-selected={i === active}
                        className="yds-command__item"
                        onMouseMove={() => setActive(i)}
                        onClick={() => run(c)}
                      >
                        {c.icon ? <span className="yds-command__item-icon" aria-hidden="true">{c.icon}</span> : null}
                        <span className="yds-command__label">{c.label}</span>
                        {c.shortcut ? <span aria-hidden="true"><Kbd keys={c.shortcut} /></span> : null}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
