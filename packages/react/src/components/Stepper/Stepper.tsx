import type { ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { CheckIcon } from "../../icons/internal.js";

export type StepperStep = { label: ReactNode; description?: ReactNode };

export type StepperProps = {
  steps: StepperStep[];
  /** Índice do passo atual (começa em 0). Os anteriores aparecem como concluídos. */
  current: number;
  orientation?: "horizontal" | "vertical";
  /** Nome da lista pro leitor de tela, ex.: "Criar espaço". */
  label?: string;
  className?: string;
};

/** Mostra em que passo a pessoa está num fluxo (cadastro, criar espaço). Só indica: a navegação fica nos botões do fluxo. */
export function Stepper({ steps, current, orientation = "horizontal", label, className }: StepperProps) {
  const { messages } = useYds();
  return (
    <ol aria-label={label} className={["yds-stepper", `yds-stepper--${orientation}`, className].filter(Boolean).join(" ")}>
      {steps.map((s, i) => {
        const status = i < current ? "done" : i === current ? "current" : "next";
        return (
          <li key={i} className={`yds-stepper__step yds-stepper__step--${status}`} aria-current={status === "current" ? "step" : undefined}>
            <span className="yds-stepper__marker" aria-hidden="true">{status === "done" ? <CheckIcon /> : i + 1}</span>
            <span className="yds-stepper__text">
              <span className="yds-stepper__label">
                <span className="yds-visually-hidden">{messages.step(i + 1, steps.length)}: </span>
                {s.label}
                {status !== "next" ? <span className="yds-visually-hidden"> ({status === "done" ? messages.stepDone : messages.stepCurrent})</span> : null}
              </span>
              {s.description ? <span className="yds-stepper__description">{s.description}</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
