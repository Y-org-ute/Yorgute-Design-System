import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type SliderProps = {
  /** Rótulo visível: "Raio da busca". */
  label: ReactNode;
  /** Um número, ou dois pra faixa (de/até). */
  value?: number | number[];
  defaultValue?: number | number[];
  onValueChange?: (value: number | number[]) => void;
  /** Chamado ao soltar: bom pra buscar só no fim do arrasto. */
  onValueCommitted?: (value: number | number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Formato do número (ex.: `{ style: "unit", unit: "kilometer" }`). */
  format?: Intl.NumberFormatOptions;
  /** Mostra o valor ao lado do rótulo. Padrão: true. */
  showValue?: boolean;
  /** Nomes de cada alça numa faixa, pro leitor de tela. Padrão: o rótulo. */
  thumbLabels?: string[];
  name?: string;
  disabled?: boolean;
  className?: string;
};

/**
 * Escolha de um valor (ou faixa) numa régua: distância, preço, volume. Setas mudam de 1 em 1,
 * Page Up/Down pulam, Home/End vão às pontas. Se o número exato importa, prefira NumberInput.
 */
export function Slider({ label, value, defaultValue, onValueChange, onValueCommitted, min = 0, max = 100, step = 1, format, showValue = true, thumbLabels, name, disabled, className }: SliderProps) {
  const { locale } = useYds();
  const initial = value ?? defaultValue ?? min;
  const thumbs = Array.isArray(initial) ? initial.length : 1;
  return (
    <BaseSlider.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (v) => onValueChange(v as number | number[]) : undefined}
      onValueCommitted={onValueCommitted ? (v) => onValueCommitted(v as number | number[]) : undefined}
      min={min}
      max={max}
      step={step}
      format={format}
      locale={locale}
      name={name}
      disabled={disabled}
      className={["yds-slider", className].filter(Boolean).join(" ")}
    >
      <div className="yds-slider__head">
        <BaseSlider.Label className="yds-slider__label">{label}</BaseSlider.Label>
        {showValue ? <BaseSlider.Value className="yds-slider__value" /> : null}
      </div>
      <BaseSlider.Control className="yds-slider__control">
        <BaseSlider.Track className="yds-slider__track">
          <BaseSlider.Indicator className="yds-slider__indicator" />
          {Array.from({ length: thumbs }, (_, i) => (
            <BaseSlider.Thumb key={i} index={thumbs > 1 ? i : undefined} className="yds-slider__thumb" getAriaLabel={thumbLabels ? (idx) => thumbLabels[idx] ?? "" : undefined} />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
