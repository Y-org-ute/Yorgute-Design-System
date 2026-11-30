import { useEffect, useRef, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { DangerIcon } from "../../icons/internal.js";

export type ErrorSummaryItem = {
  /** Id do campo com erro. O link leva o foco até ele. */
  fieldId: string;
  message: ReactNode;
};

export type ErrorSummaryProps = {
  errors: ErrorSummaryItem[];
  title?: ReactNode;
  /** Recebe o foco ao aparecer, pra quem usa teclado ou leitor saber na hora. Padrão: true. */
  autoFocus?: boolean;
  className?: string;
};

/**
 * Resumo de erros no topo do formulário, depois de enviar. Cada erro é um link que leva
 * direto pro campo. Use junto com o `error` de cada Field, nunca no lugar dele. Antes: ValidationSummary.
 */
export function ErrorSummary({ errors, title, autoFocus = true, className }: ErrorSummaryProps) {
  const { messages } = useYds();
  const box = useRef<HTMLDivElement>(null);
  const count = errors.length;
  useEffect(() => {
    if (autoFocus && count) box.current?.focus();
  }, [autoFocus, count]);
  if (!count) return null;
  return (
    <div ref={box} tabIndex={-1} role="alert" aria-labelledby="yds-error-summary-title" className={["yds-error-summary", className].filter(Boolean).join(" ")}>
      <p id="yds-error-summary-title" className="yds-error-summary__title">
        <span className="yds-error-summary__icon" aria-hidden="true"><DangerIcon /></span>
        {title ?? messages.errorSummaryTitle}
      </p>
      <ul className="yds-error-summary__list">
        {errors.map((e) => (
          <li key={e.fieldId}>
            <a
              href={`#${e.fieldId}`}
              className="yds-error-summary__link"
              onClick={(ev) => {
                const el = document.getElementById(e.fieldId);
                if (!el) return;
                ev.preventDefault();
                el.scrollIntoView({ block: "center" });
                el.focus();
              }}
            >
              {e.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
