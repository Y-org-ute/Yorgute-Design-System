import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import type { ReactNode } from "react";
import { usePortalContainer } from "../../provider/YdsProvider.js";

export type ContextMenuProps = {
  /** A área que abre o menu com clique direito (ou toque longo no celular). */
  children: ReactNode;
  /** Os itens: use MenuItem, MenuLinkItem, MenuSeparator e MenuGroup, os mesmos do Menu. */
  menu: ReactNode;
  className?: string;
};

/**
 * Menu de clique direito ou toque longo. É um atalho: as mesmas ações precisam existir num botão
 * visível (um Menu), porque muita gente nunca descobre o clique direito.
 */
export function ContextMenu({ children, menu, className }: ContextMenuProps) {
  const portal = usePortalContainer();
  return (
    <BaseContextMenu.Root>
      <BaseContextMenu.Trigger className={["yds-context-area", className].filter(Boolean).join(" ")}>{children}</BaseContextMenu.Trigger>
      <BaseContextMenu.Portal container={portal}>
        <BaseContextMenu.Positioner className="yds-floating">
          <BaseContextMenu.Popup className="yds-menu">{menu}</BaseContextMenu.Popup>
        </BaseContextMenu.Positioner>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  );
}
