import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { usePortalContainer } from "../../provider/YdsProvider.js";

export type MenuProps = {
  /** O elemento que abre o menu (geralmente um Button). */
  trigger: ReactElement;
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  open?: boolean;
  onOpenChange?: ComponentProps<typeof BaseMenu.Root>["onOpenChange"];
  className?: string;
};

/**
 * Lista de ações que abre a partir de um botão. Setas navegam, digitar uma letra pula pro item,
 * Esc fecha e o foco volta pro botão. Junta o Menu e o Dropdown antigos.
 */
export function Menu({ trigger, children, side = "bottom", align = "start", open, onOpenChange, className }: MenuProps) {
  const portal = usePortalContainer();
  return (
    <BaseMenu.Root open={open} onOpenChange={onOpenChange}>
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal container={portal}>
        <BaseMenu.Positioner side={side} align={align} sideOffset={4} collisionPadding={8} className="yds-floating">
          <BaseMenu.Popup className={["yds-menu", className].filter(Boolean).join(" ")}>{children}</BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}

type ItemExtras = {
  /** Ícone antes do texto. Decorativo. */
  icon?: ReactNode;
  /** `danger` pra ações destrutivas (sair, apagar). */
  tone?: "default" | "danger";
};

export type MenuItemProps = Omit<ComponentProps<typeof BaseMenu.Item>, "className"> & ItemExtras & { className?: string };
export type MenuLinkItemProps = Omit<ComponentProps<typeof BaseMenu.LinkItem>, "className"> & ItemExtras & { className?: string };

const itemClass = (tone: ItemExtras["tone"], className?: string) =>
  ["yds-menu__item", tone === "danger" && "yds-menu__item--danger", className].filter(Boolean).join(" ");

export function MenuItem({ icon, tone = "default", className, children, ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item {...props} className={itemClass(tone, className)}>
      {icon ? <span className="yds-menu__icon" aria-hidden="true">{icon}</span> : null}
      <span className="yds-menu__label">{children}</span>
    </BaseMenu.Item>
  );
}

/** Item que navega (vira <a>). */
export function MenuLinkItem({ icon, tone = "default", className, children, ...props }: MenuLinkItemProps) {
  return (
    <BaseMenu.LinkItem {...props} className={itemClass(tone, className)}>
      {icon ? <span className="yds-menu__icon" aria-hidden="true">{icon}</span> : null}
      <span className="yds-menu__label">{children}</span>
    </BaseMenu.LinkItem>
  );
}

export function MenuSeparator() {
  return <BaseMenu.Separator className="yds-menu__separator" />;
}

export function MenuGroup({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <BaseMenu.Group className="yds-menu__group">
      <BaseMenu.GroupLabel className="yds-menu__group-label">{label}</BaseMenu.GroupLabel>
      {children}
    </BaseMenu.Group>
  );
}
