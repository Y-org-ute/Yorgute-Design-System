import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { usePortalContainer } from "../../provider/YdsProvider.js";

export type TooltipProps = {
  /** O texto da dica. Curto, e nunca informação essencial: no celular ele não aparece. */
  content: ReactNode;
  /** O elemento que recebe a dica (um Button, um Link). Precisa aceitar ref e props. */
  children: ReactElement;
  side?: "top" | "bottom" | "left" | "right";
  /** Espera antes de abrir, em ms. Padrão: 600. */
  delay?: number;
  open?: boolean;
  onOpenChange?: ComponentProps<typeof BaseTooltip.Root>["onOpenChange"];
};

/**
 * Dica ao passar o mouse ou focar com o teclado. Em botão só de ícone, o aria-label
 * continua obrigatório: a dica complementa, não substitui. No toque, o Base UI não mostra dica.
 */
export function Tooltip({ content, children, side = "top", delay, open, onOpenChange }: TooltipProps) {
  const portal = usePortalContainer();
  return (
    <BaseTooltip.Root open={open} onOpenChange={onOpenChange}>
      <BaseTooltip.Trigger delay={delay} render={children} />
      <BaseTooltip.Portal container={portal}>
        <BaseTooltip.Positioner side={side} sideOffset={8} className="yds-floating">
          <BaseTooltip.Popup className="yds-tooltip">{content}</BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}

/** Opcional, na raiz: depois da primeira dica, as próximas abrem sem espera. */
export const TooltipProvider = BaseTooltip.Provider;
