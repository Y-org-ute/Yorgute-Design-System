import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { useState, type ReactElement, type ReactNode } from "react";
import { useYds, usePortalContainer } from "../../provider/YdsProvider.js";
import { Button } from "../Button/Button.js";

export type AlertDialogProps = {
  trigger?: ReactElement;
  /** Pergunta direta: "Sair do espaço?" */
  title: ReactNode;
  /** O que acontece se confirmar. Obrigatório: ninguém confirma no escuro. */
  description: ReactNode;
  /** Verbo da ação: "Sair", "Apagar recado". Nunca "OK" ou "Sim". */
  confirmLabel: string;
  cancelLabel?: string;
  /** `danger` (padrão) pra ação destrutiva, `primary` pra confirmação comum. */
  tone?: "danger" | "primary";
  /** Pode ser assíncrono: o botão mostra carregando e a janela só fecha quando terminar. */
  onConfirm: () => void | Promise<void>;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/**
 * Confirmação de algo sério ou sem volta. Não fecha clicando fora, e o foco começa no Cancelar
 * pra ninguém apagar nada com um Enter apressado.
 */
export function AlertDialog({ trigger, title, description, confirmLabel, cancelLabel, tone = "danger", onConfirm, open, defaultOpen, onOpenChange }: AlertDialogProps) {
  const { messages } = useYds();
  const portal = usePortalContainer();
  const [own, setOwn] = useState(defaultOpen ?? false);
  const [busy, setBusy] = useState(false);
  const isOpen = open ?? own;
  const setOpen = (next: boolean) => {
    if (busy) return;
    if (open === undefined) setOwn(next);
    onOpenChange?.(next);
  };
  const confirm = async () => {
    setBusy(true);
    try {
      await onConfirm();
      if (open === undefined) setOwn(false);
      onOpenChange?.(false);
    } finally {
      setBusy(false);
    }
  };
  return (
    <BaseAlertDialog.Root open={isOpen} onOpenChange={setOpen}>
      {trigger ? <BaseAlertDialog.Trigger render={trigger} /> : null}
      <BaseAlertDialog.Portal container={portal}>
        <BaseAlertDialog.Backdrop className="yds-dialog__backdrop" />
        <BaseAlertDialog.Viewport className="yds-dialog__viewport">
          <BaseAlertDialog.Popup className="yds-dialog yds-dialog--sm yds-alert-dialog">
            <BaseAlertDialog.Title className="yds-dialog__title">{title}</BaseAlertDialog.Title>
            <BaseAlertDialog.Description className="yds-dialog__description">{description}</BaseAlertDialog.Description>
            <div className="yds-dialog__footer">
              <BaseAlertDialog.Close render={<Button variant="neutral" disabled={busy} />}>{cancelLabel ?? messages.cancel}</BaseAlertDialog.Close>
              <Button variant={tone} loading={busy} onClick={confirm}>{confirmLabel}</Button>
            </div>
          </BaseAlertDialog.Popup>
        </BaseAlertDialog.Viewport>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  );
}
