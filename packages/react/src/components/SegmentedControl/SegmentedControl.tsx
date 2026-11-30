import { useId, useState, type ChangeEvent, type ReactNode } from "react";

export type SegmentedOption = { value: string; label: ReactNode; icon?: ReactNode; disabled?: boolean };

export type SegmentedControlProps = {
  /** Nome do grupo, lido pelo leitor de tela. Obrigatório mesmo sem rótulo visível. */
  label: string;
  /** Mostra o rótulo acima. Padrão: escondido (só leitor de tela). */
  showLabel?: boolean;
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  /** Ocupa a largura toda, segmentos iguais. */
  fullWidth?: boolean;
  size?: "md" | "lg";
  className?: string;
};

/**
 * Escolha única entre 2 a 5 opções curtas que mudam a visualização (Lista · Grade, Dia · Semana).
 * Por baixo é um grupo de radios nativos: setas trocam a opção. Pra trocar de seção com conteúdo, use Tabs.
 */
export function SegmentedControl({ label, showLabel = false, options, value, defaultValue, onValueChange, name, fullWidth = false, size = "md", className }: SegmentedControlProps) {
  const auto = useId();
  const group = name ?? `yds-seg-${auto}`;
  const [own, setOwn] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? own;
  return (
    <fieldset className={["yds-segmented", fullWidth && "yds-segmented--full", `yds-segmented--${size}`, className].filter(Boolean).join(" ")}>
      <legend className={showLabel ? "yds-segmented__legend" : "yds-visually-hidden"}>{label}</legend>
      <div className="yds-segmented__track">
        {options.map((o) => (
          <label key={o.value} className={["yds-segmented__option", o.disabled && "yds-segmented__option--disabled"].filter(Boolean).join(" ")}>
            <input
              type="radio"
              className="yds-visually-hidden"
              name={group}
              value={o.value}
              checked={current === o.value}
              disabled={o.disabled}
              onChange={(e) => { if (value === undefined) setOwn(o.value); onValueChange?.(o.value, e); }}
            />
            <span className="yds-segmented__face">
              {o.icon ? <span className="yds-segmented__icon" aria-hidden="true">{o.icon}</span> : null}
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
