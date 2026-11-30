import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type AppShellProps = HTMLAttributes<HTMLDivElement> & {
  /** Barra do topo (use o Header). */
  header?: ReactNode;
  /** Coluna da esquerda (navegação). Some abaixo de 900px. */
  nav?: ReactNode;
  /** Coluna da direita (amizades, espaços, extras). Some abaixo de 1200px. */
  aside?: ReactNode;
  /** Barra de baixo no celular (use o BottomNav). Aparece só abaixo de 900px. */
  bottomNav?: ReactNode;
  /** Id do conteúdo principal, alvo do "Pular pro conteúdo". */
  mainId?: string;
  children: ReactNode;
};

/**
 * A casca da página: topo, navegação, conteúdo e lateral, no grid 320 · 1fr · 320 do Yorgute
 * (container de até 1280). Já vem com o link "Pular pro conteúdo" pra quem navega por teclado.
 */
export function AppShell({ header, nav, aside, bottomNav, mainId = "conteudo", className, children, ...rest }: AppShellProps) {
  const { messages } = useYds();
  return (
    <div {...rest} className={["yds-shell", nav && "yds-shell--nav", aside && "yds-shell--aside", bottomNav && "yds-shell--bottom", className].filter(Boolean).join(" ")}>
      <a className="yds-skip-link" href={`#${mainId}`}>{messages.skipToContent}</a>
      {header}
      <div className="yds-shell__body">
        {nav ? <div className="yds-shell__nav">{nav}</div> : null}
        <main id={mainId} tabIndex={-1} className="yds-shell__main">{children}</main>
        {aside ? <aside className="yds-shell__aside">{aside}</aside> : null}
      </div>
      {bottomNav ? <div className="yds-shell__bottom">{bottomNav}</div> : null}
    </div>
  );
}
