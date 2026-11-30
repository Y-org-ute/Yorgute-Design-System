import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { useYds, usePortalContainer } from "../../provider/YdsProvider.js";
import { XIcon } from "../../icons/internal.js";

export type DialogProps = {
  /** O elemento que abre (opcional se você controla com open/onOpenChange). */
  trigger?: ReactElement;
  /** Título: obrigatório, é o nome da janela pro leitor de tela. */
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Ações no rodapé (ex.: Cancelar e Salvar). */
  footer?: ReactNode;
  /** `sm` 400 · `md` 560 (padrão) · `lg` 760. */
  size?: "sm" | "md" | "lg";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: ComponentProps<typeof BaseDialog.Root>["onOpenChange"];
  /** Clicar fora fecha? Padrão: true. Desligue em formulário longo pra não perder o que foi digitado. */
  dismissible?: boolean;
  className?: string;
};

/**
 * Janela por cima da página pra uma tarefa curta: editar, convidar, ver detalhe.
 * Prende o foco dentro, Esc fecha e o foco volta pro botão que abriu. Pra confirmar algo sem volta, use AlertDialog.
 */
export function Dialog({ trigger, title, description, children, footer, size = "md", open, defaultOpen, onOpenChange, dismissible = true, className }: DialogProps) {
  const { messages } = useYds();
  const portal = usePortalContainer();
  return (
    <BaseDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} disablePointerDismissal={!dismissible}>
      {trigger ? <BaseDialog.Trigger render={trigger} /> : null}
      <BaseDialog.Portal container={portal}>
        <BaseDialog.Backdrop className="yds-dialog__backdrop" />
        <BaseDialog.Viewport className="yds-dialog__viewport">
          <BaseDialog.Popup className={["yds-dialog", `yds-dialog--${size}`, className].filter(Boolean).join(" ")}>
            <div className="yds-dialog__head">
              <BaseDialog.Title className="yds-dialog__title">{title}</BaseDialog.Title>
              <BaseDialog.Close className="yds-dialog__close" aria-label={messages.close}><XIcon /></BaseDialog.Close>
            </div>
            {description ? <BaseDialog.Description className="yds-dialog__description">{description}</BaseDialog.Description> : null}
            {children ? <div className="yds-dialog__body">{children}</div> : null}
            {footer ? <div className="yds-dialog__footer">{footer}</div> : null}
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

/** Botão que fecha o Dialog em volta (ex.: Cancelar). Passe o seu botão em `render`. */
export const DialogClose = BaseDialog.Close;
