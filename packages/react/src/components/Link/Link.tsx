import type { AnchorHTMLAttributes, ReactNode, Ref } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { ExternalIcon } from "../../icons/internal.js";

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** `default`: na cor principal, sublinhado. `subtle`: na cor do texto, sublinha no hover. */
  variant?: "default" | "subtle";
  /** Abre em outra aba, mostra o ícone e avisa o leitor de tela. */
  external?: boolean;
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
};

/** Link de texto. Pra uma ação com cara de botão, use Button com href. */
export function Link({ variant = "default", external = false, className, children, target, rel, ref, ...rest }: LinkProps) {
  const { messages } = useYds();
  return (
    <a
      {...rest}
      ref={ref}
      target={external ? "_blank" : target}
      rel={external ? (rel ?? "noopener noreferrer") : rel}
      className={["yds-link", `yds-link--${variant}`, className].filter(Boolean).join(" ")}
    >
      {children}
      {external ? (
        <>
          <span className="yds-link__icon"><ExternalIcon /></span>
          <span className="yds-visually-hidden"> ({messages.opensInNewTab})</span>
        </>
      ) : null}
    </a>
  );
}
