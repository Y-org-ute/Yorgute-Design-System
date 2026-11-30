import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { XIcon } from "../../icons/internal.js";

export type BannerProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  /** `primary` (padrão), `accent` ou `neutral`. */
  tone?: "primary" | "accent" | "neutral";
  title: ReactNode;
  /** Ações (Buttons). */
  actions?: ReactNode;
  /** Ilustração ou imagem ao lado. Decorativa: o texto precisa se sustentar sozinho. */
  media?: ReactNode;
  onDismiss?: () => void;
};

/**
 * Chamada grande da página: convite pra cadastrar, novidade, campanha.
 * Os banners do Yorgute (cadastre, colabore, ajuda) viram exemplos montados com este.
 */
export function Banner({ tone = "primary", title, actions, media, onDismiss, className, children, ...rest }: BannerProps) {
  const { messages } = useYds();
  return (
    <section {...rest} className={["yds-banner", `yds-banner--${tone}`, media ? "yds-banner--with-media" : null, className].filter(Boolean).join(" ")}>
      <div className="yds-banner__body">
        <h2 className="yds-banner__title">{title}</h2>
        {children ? <div className="yds-banner__text">{children}</div> : null}
        {actions ? <div className="yds-banner__actions">{actions}</div> : null}
      </div>
      {media ? <div className="yds-banner__media" aria-hidden="true">{media}</div> : null}
      {onDismiss ? (
        <button type="button" className="yds-alert__close yds-banner__close" aria-label={messages.close} onClick={onDismiss}><XIcon /></button>
      ) : null}
    </section>
  );
}
