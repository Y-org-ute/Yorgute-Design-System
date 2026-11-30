import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { useYds, usePortalContainer } from "../../provider/YdsProvider.js";
import { XIcon } from "../../icons/internal.js";

export type DrawerProps = {
  /** O elemento que abre (opcional se você controla com open/onOpenChange). */
  trigger?: ReactElement;
  /** Título: obrigatório, é o nome da janela pro leitor de tela. */
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Rodapé fixo (ações). */
  footer?: ReactNode;
  /** `right` (padrão) ou `left` pra gaveta lateral; `bottom` é o sheet do celular. */
  side?: "right" | "left" | "bottom";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: ComponentProps<typeof BaseDrawer.Root>["onOpenChange"];
  className?: string;
};

const swipe = { right: "right", left: "left", bottom: "down" } as const;

/**
 * Gaveta que desliza da lateral, ou o sheet que sobe de baixo no celular.
 * Prende o foco dentro, Esc e o fundo fecham, dá pra arrastar pra fechar. Junta Drawer e StackSheet.
 */
export function Drawer({ trigger, title, description, children, footer, side = "right", open, defaultOpen, onOpenChange, className }: DrawerProps) {
  const portal = usePortalContainer();
  const { messages } = useYds();
  return (
    <BaseDrawer.Root swipeDirection={swipe[side]} open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger ? <BaseDrawer.Trigger render={trigger} /> : null}
      <BaseDrawer.Portal container={portal}>
        <BaseDrawer.Backdrop className="yds-drawer__backdrop" />
        <BaseDrawer.Viewport className={`yds-drawer__viewport yds-drawer__viewport--${side}`}>
          <BaseDrawer.Popup className={["yds-drawer", `yds-drawer--${side}`, className].filter(Boolean).join(" ")}>
            {side === "bottom" ? <span className="yds-drawer__handle" aria-hidden="true" /> : null}
            <BaseDrawer.Content className="yds-drawer__content">
              <div className="yds-drawer__head">
                <BaseDrawer.Title className="yds-drawer__title">{title}</BaseDrawer.Title>
                <BaseDrawer.Close className="yds-alert__close yds-drawer__close" aria-label={messages.close}><XIcon /></BaseDrawer.Close>
              </div>
              {description ? <BaseDrawer.Description className="yds-drawer__description">{description}</BaseDrawer.Description> : null}
              {children ? <div className="yds-drawer__body">{children}</div> : null}
              {footer ? <div className="yds-drawer__footer">{footer}</div> : null}
            </BaseDrawer.Content>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
}
