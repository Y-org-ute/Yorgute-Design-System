import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
  Ref,
} from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { isDev } from "../../utils/env.js";

export type ButtonVariant = "primary" | "accent" | "neutral" | "danger" | "success" | "ghost";
export type ButtonSize = "md" | "lg";

type CommonProps = {
  /** Papel visual. `primary` é a ação principal da tela; use no máximo um por área. */
  variant?: ButtonVariant;
  /** `md` (32px, com área de toque de 44px) ou `lg` (44px). */
  size?: ButtonSize;
  /** Ícone antes do texto. Decorativo: o texto já diz o que o botão faz. */
  startIcon?: ReactNode;
  /** Ícone depois do texto (ex.: seta de "próximo"). */
  endIcon?: ReactNode;
  /** Mostra o carregando, mantém o foco e ignora cliques. */
  loading?: boolean;
  /** Ocupa a largura toda do pai. */
  fullWidth?: boolean;
  disabled?: boolean;
  /** Texto do botão. Sem texto, o botão vira só ícone e `aria-label` passa a ser obrigatório. */
  children?: ReactNode;
  className?: string;
};

export type ButtonAsButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
    ref?: Ref<HTMLButtonElement>;
  };

export type ButtonAsLinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    /** Com `href`, o botão vira um link (`<a>`) com a mesma aparência. */
    href: string;
    ref?: Ref<HTMLAnchorElement>;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function buttonClassName({
  variant = "primary",
  size = "md",
  iconOnly = false,
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  fullWidth?: boolean;
  className?: string;
}) {
  return [
    "yds-button",
    `yds-button--${variant}`,
    `yds-button--${size}`,
    iconOnly && "yds-button--icon-only",
    fullWidth && "yds-button--full",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

/**
 * Botão pra uma ação. Com `href`, vira link com a mesma aparência (junta Button e ButtonLink).
 * Só ícone? Passe `aria-label`. Carregando, mantém o foco e anuncia pro leitor de tela.
 */
export function Button(props: ButtonProps) {
  const { messages } = useYds();
  const {
    variant = "primary",
    size = "md",
    startIcon,
    endIcon,
    loading = false,
    fullWidth = false,
    disabled = false,
    children,
    className,
    ...rest
  } = props;

  const hasLabel = children !== undefined && children !== null && children !== false && children !== "";
  const iconOnly = !hasLabel;

  if (isDev() && iconOnly && !rest["aria-label"] && !rest["aria-labelledby"]) {
    console.warn("[Yorgute DS] Button sem texto precisa de aria-label pra leitor de tela.");
  }

  const classes = buttonClassName({ variant, size, iconOnly, fullWidth, className });
  const inactive = disabled || loading;

  const content = (
    <>
      {loading ? (
        <span className="yds-button__spinner" aria-hidden="true" />
      ) : startIcon ? (
        <span className="yds-button__icon" aria-hidden="true">{startIcon}</span>
      ) : null}
      {hasLabel ? <span className="yds-button__label">{children}</span> : null}
      {!loading && endIcon ? (
        <span className="yds-button__icon" aria-hidden="true">{endIcon}</span>
      ) : null}
      {loading ? <span className="yds-visually-hidden">{messages.loading}</span> : null}
    </>
  );

  if (rest.href !== undefined) {
    const { href, onClick, ref, ...anchorRest } = rest as ButtonAsLinkProps;
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (inactive) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };
    return (
      <a
        {...anchorRest}
        ref={ref}
        // Link desabilitado perde o href: não navega, não entra no Tab e o leitor anuncia "desabilitado".
        href={disabled ? undefined : href}
        role={disabled ? "link" : anchorRest.role}
        aria-disabled={inactive || undefined}
        aria-busy={loading || undefined}
        className={classes}
        onClick={handleClick}
      >
        {content}
      </a>
    );
  }

  const { type = "button", onClick, ref, ...buttonRest } = rest as ButtonAsButtonProps;
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };
  return (
    <button
      {...buttonRest}
      ref={ref}
      type={type}
      // Carregando continua focável (aria-disabled); desabilitado de verdade sai do Tab.
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      className={classes}
      onClick={handleClick}
    >
      {content}
    </button>
  );
}
