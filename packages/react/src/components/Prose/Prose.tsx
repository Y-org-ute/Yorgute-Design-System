import type { HTMLAttributes, ReactNode } from "react";

export type ProseProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

/**
 * Estilo pra texto rico (posts, descrições, termos): parágrafos, listas, links, citação,
 * código e imagem. Se o conteúdo vier como HTML de usuário, sanitize antes (ex.: DOMPurify)
 * e passe por dangerouslySetInnerHTML. Antes chamava RichTextContent.
 */
export function Prose({ className, ...rest }: ProseProps) {
  return <div {...rest} className={["yds-prose", className].filter(Boolean).join(" ")} />;
}
