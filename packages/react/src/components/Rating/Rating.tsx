import { useId, useState, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { StarIcon } from "../../icons/internal.js";

export type RatingProps = {
  /** Nota atual. Só leitura aceita fração (4.5). */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Quantas estrelas. Padrão: 5. */
  max?: number;
  /** Só mostra a nota (média de avaliações). Sem `readOnly`, vira um grupo de escolha. */
  readOnly?: boolean;
  /** Pergunta do grupo, quando é pra avaliar: "Como foi o encontro?". */
  label?: ReactNode;
  name?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * Nota em estrelas. Pra avaliar, é um grupo de radios (setas trocam, o leitor diz "3 estrelas").
 * Pra mostrar média, é uma imagem com o texto "4,5 de 5 estrelas".
 */
export function Rating({ value, defaultValue = 0, onValueChange, max = 5, readOnly = false, label, name, size = "md", className }: RatingProps) {
  const { messages, locale } = useYds();
  const auto = useId();
  const [own, setOwn] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const current = value ?? own;
  const cls = ["yds-rating", `yds-rating--${size}`, className].filter(Boolean).join(" ");

  if (readOnly) {
    const shown = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(current);
    return (
      <span className={cls} role="img" aria-label={messages.ratingLabel(shown, max)}>
        <span className="yds-rating__stars" aria-hidden="true">
          {Array.from({ length: max }, (_, i) => <StarIcon key={i} />)}
          <span className="yds-rating__fill" style={{ width: `${Math.max(0, Math.min(1, current / max)) * 100}%` }}>
            {Array.from({ length: max }, (_, i) => <StarIcon key={i} filled />)}
          </span>
        </span>
      </span>
    );
  }

  const group = name ?? `yds-rating-${auto}`;
  const lit = hover ?? current;
  return (
    <fieldset className={[cls, "yds-rating--input"].join(" ")} onMouseLeave={() => setHover(null)}>
      {label ? <legend className="yds-field__label">{label}</legend> : <legend className="yds-visually-hidden">{messages.ratingLabel(String(current), max)}</legend>}
      <span className="yds-rating__stars">
        {Array.from({ length: max }, (_, i) => {
          const n = i + 1;
          return (
            <label key={n} className={["yds-rating__star", n <= lit && "yds-rating__star--on"].filter(Boolean).join(" ")} onMouseEnter={() => setHover(n)}>
              <input
                type="radio"
                className="yds-visually-hidden"
                name={group}
                value={n}
                checked={current === n}
                onChange={() => { if (value === undefined) setOwn(n); onValueChange?.(n); }}
              />
              <StarIcon filled={n <= lit} />
              <span className="yds-visually-hidden">{messages.star(n)}</span>
            </label>
          );
        })}
      </span>
    </fieldset>
  );
}
