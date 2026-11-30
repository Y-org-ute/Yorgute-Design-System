import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { DangerIcon, InfoIcon, SuccessIcon, XIcon } from "../../icons/internal.js";

export type FeedbackStatus = "info" | "success" | "danger" | "neutral";

export const statusIcon: Record<FeedbackStatus, () => ReactNode> = {
  info: InfoIcon,
  success: SuccessIcon,
  danger: DangerIcon,
  neutral: InfoIcon,
};

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  status?: FeedbackStatus;
  title?: ReactNode;
  /** Ação no fim (ex.: um Link ou Button pequeno). */
  action?: ReactNode;
  /** Mostra o X e chama esta função ao fechar. */
  onDismiss?: () => void;
  /** Troca o ícone do status; `null` tira o ícone. */
  icon?: ReactNode | null;
};

/**
 * Mensagem dentro do conteúdo, perto do que ela fala. Erro (danger) é anunciado na hora;
 * os outros, com calma. Pra aviso da página inteira, use Banner; pra algo que some sozinho, Toast.
 */
export function Alert({ status = "info", title, action, onDismiss, icon, className, children, ...rest }: AlertProps) {
  const { messages } = useYds();
  const Icon = statusIcon[status];
  return (
    <div
      role={status === "danger" ? "alert" : "status"}
      {...rest}
      className={["yds-alert", `yds-alert--${status}`, className].filter(Boolean).join(" ")}
    >
      {icon === null ? null : <span className="yds-alert__icon" aria-hidden="true">{icon ?? <Icon />}</span>}
      <div className="yds-alert__body">
        {title ? <p className="yds-alert__title">{title}</p> : null}
        {children ? <div className="yds-alert__text">{children}</div> : null}
        {action ? <div className="yds-alert__action">{action}</div> : null}
      </div>
      {onDismiss ? (
        <button type="button" className="yds-alert__close" aria-label={messages.close} onClick={onDismiss}><XIcon /></button>
      ) : null}
    </div>
  );
}
