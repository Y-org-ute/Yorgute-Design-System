import { useState, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { PauseIcon, PlayIcon } from "../../icons/internal.js";

export type MarqueeProps = {
  /** O texto (ou conteúdo curto) que corre. */
  children: ReactNode;
  /** Segundos por volta. Padrão: 20. */
  duration?: number;
  /** Nome da região pro leitor de tela ("Avisos"). */
  label?: string;
  className?: string;
};

/**
 * Letreiro que corre de lado, do jeitinho do Yorgute. Tem botão de pausar (WCAG 2.2.2), para no hover e no foco,
 * e fica parado pra quem pediu menos movimento. O leitor de tela lê o texto uma vez só.
 */
export function Marquee({ children, duration = 20, label, className }: MarqueeProps) {
  const { messages } = useYds();
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label={label} className={["yds-marquee", paused && "yds-marquee--paused", className].filter(Boolean).join(" ")} style={{ ["--yds-marquee-duration" as string]: `${duration}s` }}>
      <div className="yds-marquee__viewport">
        <div className="yds-marquee__track">
          <span className="yds-marquee__item">{children}</span>
          <span className="yds-marquee__item" aria-hidden="true">{children}</span>
        </div>
      </div>
      <button type="button" className="yds-marquee__toggle" aria-pressed={paused} aria-label={messages.pause} onClick={() => setPaused((p) => !p)}>
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
    </section>
  );
}
