import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { useYds, usePortalContainer } from "../../provider/YdsProvider.js";
import { XIcon } from "../../icons/internal.js";

export type PopoverProps = {
  /** O elemento que abre (Button, Avatar, AvatarGroup…). */
  trigger: ReactElement;
  /** Título do painel. Recomendado: é o que o leitor de tela anuncia ao abrir. */
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  /** Mostra o X de fechar. Padrão: true. Esc e clique fora fecham sempre. */
  showClose?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: ComponentProps<typeof BasePopover.Root>["onOpenChange"];
  className?: string;
};

/** Painel que abre ao clicar, preso a um elemento. Esc e clique fora fecham; o foco volta pro gatilho. */
export function Popover({ trigger, title, description, children, side = "bottom", align = "center", showClose = true, open, defaultOpen, onOpenChange, className }: PopoverProps) {
  const portal = usePortalContainer();
  const { messages } = useYds();
  return (
    <BasePopover.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal container={portal}>
        <BasePopover.Positioner side={side} align={align} sideOffset={8} collisionPadding={8} className="yds-floating">
          <BasePopover.Popup className={["yds-popover", className].filter(Boolean).join(" ")}>
            {title || showClose ? (
              <div className="yds-popover__head">
                {title ? <BasePopover.Title className="yds-popover__title">{title}</BasePopover.Title> : <span />}
                {showClose ? <BasePopover.Close className="yds-alert__close yds-popover__close" aria-label={messages.close}><XIcon /></BasePopover.Close> : null}
              </div>
            ) : null}
            {description ? <BasePopover.Description className="yds-popover__description">{description}</BasePopover.Description> : null}
            {children ? <div className="yds-popover__body">{children}</div> : null}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
