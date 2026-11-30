import { PreviewCard } from "@base-ui/react/preview-card";
import type { ReactElement, ReactNode } from "react";
import { usePortalContainer } from "../../provider/YdsProvider.js";

export type HoverCardProps = {
  /** O link que mostra a prévia. Precisa ser um <a> com href: no toque, ele só navega. */
  trigger: ReactElement;
  /** A prévia (ex.: mini perfil). Nada aqui pode ser só da prévia: tudo tem que existir na página do link. */
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  /** Tempo até abrir, em ms. Padrão: 600. */
  delay?: number;
  className?: string;
};

/**
 * Prévia de um link ao passar o mouse ou focar com o teclado (ex.: @menção mostra o mini perfil).
 * É um extra pra quem usa mouse: no celular o link só navega, então nunca guarde ação ou informação só aqui.
 */
export function HoverCard({ trigger, children, side = "bottom", delay = 600, className }: HoverCardProps) {
  const portal = usePortalContainer();
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger render={trigger} delay={delay} />
      <PreviewCard.Portal container={portal}>
        <PreviewCard.Positioner side={side} sideOffset={8} collisionPadding={8} className="yds-floating">
          <PreviewCard.Popup className={["yds-popover", "yds-hovercard", className].filter(Boolean).join(" ")}>{children}</PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}
