import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type SkipLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Id do conteúdo principal, com #. Padrão: "#conteudo". */
  href?: string;
  /** Padrão: "Pular pro conteúdo" no idioma do provider. */
  children?: ReactNode;
};

/**
 * Primeiro link da página, invisível até receber foco pelo Tab. Leva direto pro conteúdo,
 * sem passar pelo menu inteiro. A AppShell já inclui um; use este se montar a página sem ela.
 */
export function SkipLink({ href = "#conteudo", children, className, ...rest }: SkipLinkProps) {
  const { messages } = useYds();
  return <a {...rest} href={href} className={["yds-skip-link", className].filter(Boolean).join(" ")}>{children ?? messages.skipToContent}</a>;
}
