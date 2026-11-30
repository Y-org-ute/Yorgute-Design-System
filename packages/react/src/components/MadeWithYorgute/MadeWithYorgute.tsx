import type { AnchorHTMLAttributes } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export const YORGUTE_DS_URL = "https://github.com/Y-org-ute/Yorgute-Design-System";

export type MadeWithYorguteProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
  /** `subtle` (padrão): discreto, pra rodapé. `filled`: pílula com fundo. */
  variant?: "subtle" | "filled";
};

/**
 * Selo "Feito com Yorgute DS" pro rodapé. Opcional: a licença MIT não obriga,
 * mas é o jeito de quem usa o DS dar crédito e ajudar o projeto a crescer.
 */
export function MadeWithYorgute({ variant = "subtle", className, href = YORGUTE_DS_URL, ...rest }: MadeWithYorguteProps) {
  const { messages } = useYds();
  const classes = ["yds-made-with", `yds-made-with--${variant}`, className].filter(Boolean).join(" ");
  return (
    <a {...rest} href={href} className={classes} target={rest.target ?? "_blank"} rel={rest.rel ?? "noopener"}>
      <span className="yds-made-with__dot" aria-hidden="true" />
      <span>
        {messages.madeWith} <strong className="yds-made-with__name">Yorgute DS</strong>
      </span>
    </a>
  );
}
