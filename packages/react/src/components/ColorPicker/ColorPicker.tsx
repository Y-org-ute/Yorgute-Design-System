import { useId, useState, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { contrastRatio, fixContrast, hexToRgb } from "../../utils/color.js";
import { Button } from "../Button/Button.js";

export type ColorPickerProps = {
  label: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (hex: string) => void;
  /** Cor contra a qual medir o contraste (o fundo onde ela vai aparecer). */
  contrastWith?: string;
  /** `text` (4,5:1, padrão) ou `graphic` (3:1, ícone e borda). */
  purpose?: "text" | "graphic";
  description?: ReactNode;
  className?: string;
};

/**
 * Escolher cor (de marca, de espaço) com o aviso de contraste ao vivo: mostra a razão, se passa,
 * e oferece a cor mais parecida que passa. Seletor nativo + campo hex pra quem cola o código.
 */
export function ColorPicker({ label, value, defaultValue = "#6d47c0", onValueChange, contrastWith, purpose = "text", description, className }: ColorPickerProps) {
  const { messages, locale } = useYds();
  const id = useId();
  const [own, setOwn] = useState(defaultValue);
  const color = value ?? own;
  const [draft, setDraft] = useState(color);
  const set = (hex: string) => { setDraft(hex); if (value === undefined) setOwn(hex); onValueChange?.(hex); };
  const min = purpose === "text" ? 4.5 : 3;
  const ratio = contrastWith ? contrastRatio(color, contrastWith) : null;
  const passes = ratio !== null && ratio >= min;
  const fix = contrastWith && ratio !== null && !passes ? fixContrast(color, contrastWith, min) : null;
  const fmt = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 2, minimumFractionDigits: 1 }).format(n);
  const descId = description ? `${id}-desc` : undefined;
  return (
    <div className={["yds-color", className].filter(Boolean).join(" ")}>
      <label className="yds-field__label" htmlFor={`${id}-hex`}>{label}</label>
      {description ? <p id={descId} className="yds-field__description">{description}</p> : null}
      <div className="yds-color__row">
        <input type="color" className="yds-color__swatch" value={hexToRgb(color) ? color : "#000000"} aria-label={typeof label === "string" ? label : undefined} aria-describedby={descId} onChange={(e) => set(e.target.value)} />
        <span className={["yds-control", "yds-color__hex", !hexToRgb(draft) && "yds-control--invalid"].filter(Boolean).join(" ")}>
          <input id={`${id}-hex`} className="yds-control__input" value={draft} maxLength={7} spellCheck={false} autoComplete="off" aria-describedby={[descId, contrastWith ? `${id}-contrast` : null].filter(Boolean).join(" ") || undefined} onChange={(e) => { const v = e.target.value.startsWith("#") ? e.target.value : `#${e.target.value}`; setDraft(v); if (hexToRgb(v)) set(v.toLowerCase()); }} />
        </span>
        {contrastWith ? <span className="yds-color__preview" aria-hidden="true" data-sample="Aa" style={{ background: contrastWith, color }} /> : null}
      </div>
      {contrastWith && ratio !== null ? (
        <div className="yds-color__contrast">
          <p id={`${id}-contrast`} className={["yds-color__ratio", passes ? "yds-color__ratio--pass" : "yds-color__ratio--fail"].join(" ")} aria-live="polite">
            <span className="yds-color__mark" aria-hidden="true">{passes ? "✓" : "!"}</span>
            {messages.contrast(fmt(ratio))} · {passes ? messages.contrastPass : messages.contrastFail(fmt(min))}
          </p>
          {fix ? <Button variant="neutral" onClick={() => set(fix)}>{messages.fixContrast} <span className="yds-color__fix" aria-hidden="true" style={{ background: fix }} /> {fix}</Button> : null}
        </div>
      ) : null}
    </div>
  );
}
