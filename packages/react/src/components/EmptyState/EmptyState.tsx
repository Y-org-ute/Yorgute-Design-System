import type { HTMLAttributes, ReactNode } from "react";

export type EmptyStateProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  /** Um convite, não uma desculpa: "Comece seu primeiro espaço", não "Nada aqui". */
  title: ReactNode;
  description?: ReactNode;
  /** Ilustração ou ícone grande. Decorativo. */
  media?: ReactNode;
  /** Botão com a ação que resolve o vazio. */
  actions?: ReactNode;
  /** `md` (padrão) pra página; `sm` dentro de um card. */
  size?: "sm" | "md";
};

/** Quando não tem nada pra mostrar: diz o que é esse lugar e o próximo passo. */
export function EmptyState({ title, description, media, actions, size = "md", className, ...rest }: EmptyStateProps) {
  return (
    <div {...rest} className={["yds-empty", `yds-empty--${size}`, className].filter(Boolean).join(" ")}>
      {media ? <div className="yds-empty__media" aria-hidden="true">{media}</div> : null}
      <p className="yds-empty__title">{title}</p>
      {description ? <p className="yds-empty__text">{description}</p> : null}
      {actions ? <div className="yds-empty__actions">{actions}</div> : null}
    </div>
  );
}
