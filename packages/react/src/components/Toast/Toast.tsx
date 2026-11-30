import { Toast as BaseToast } from "@base-ui/react/toast";
import type { ReactNode } from "react";
import { useYds, usePortalContainer } from "../../provider/YdsProvider.js";
import { statusIcon, type FeedbackStatus } from "../Alert/Alert.js";
import { XIcon } from "../../icons/internal.js";

export type ToastOptions = {
  title: ReactNode;
  description?: ReactNode;
  status?: FeedbackStatus;
  /** Ação curta, como "Desfazer". */
  action?: { label: string; onClick: () => void };
  /** Tempo pra sumir, em ms. 0 não some sozinho. Padrão: 5000. */
  timeout?: number;
};

export type ToastProviderProps = {
  children: ReactNode;
  /** Quantos aparecem ao mesmo tempo. Padrão: 3. */
  limit?: number;
  timeout?: number;
};

/**
 * Coloque uma vez, perto da raiz. Depois chame useToast().show({...}) de qualquer lugar.
 * Por baixo é o Toast do Base UI: fila, pausa no hover, foco e aviso pro leitor de tela.
 */
export function ToastProvider({ children, limit = 3, timeout = 5000 }: ToastProviderProps) {
  const portal = usePortalContainer();
  return (
    <BaseToast.Provider limit={limit} timeout={timeout}>
      {children}
      <BaseToast.Portal container={portal}>
        <BaseToast.Viewport className="yds-toast-viewport">
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

function ToastList() {
  const { toasts } = BaseToast.useToastManager();
  const { messages } = useYds();
  return (
    <>
      {toasts.map((toast) => {
        const status = (toast.type as FeedbackStatus | undefined) ?? "neutral";
        const Icon = statusIcon[status];
        return (
          <BaseToast.Root key={toast.id} toast={toast} className={["yds-toast", `yds-toast--${status}`].join(" ")}>
            <BaseToast.Content className="yds-toast__content">
              <span className="yds-alert__icon" aria-hidden="true"><Icon /></span>
              <div className="yds-toast__body">
                <BaseToast.Title className="yds-toast__title" />
                <BaseToast.Description className="yds-toast__text" />
                <BaseToast.Action className="yds-toast__action" />
              </div>
              <BaseToast.Close className="yds-alert__close" aria-label={messages.close}><XIcon /></BaseToast.Close>
            </BaseToast.Content>
          </BaseToast.Root>
        );
      })}
    </>
  );
}

/** Mostra e fecha toasts. Precisa estar dentro do ToastProvider. */
export function useToast() {
  const manager = BaseToast.useToastManager();
  return {
    show: ({ title, description, status = "neutral", action, timeout }: ToastOptions) =>
      manager.add({
        title,
        description,
        type: status,
        timeout,
        // Erro é anunciado na hora; o resto espera o leitor terminar o que está lendo.
        priority: status === "danger" ? "high" : "low",
        actionProps: action ? { children: action.label, onClick: action.onClick } : undefined,
      }),
    close: (id?: string) => manager.close(id),
  };
}
