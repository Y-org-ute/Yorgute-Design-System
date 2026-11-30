import type { HTMLAttributes, ReactNode } from "react";

export type ButtonGroupProps = HTMLAttributes<HTMLDivElement> & {
  /** O que o grupo faz, pro leitor de tela: "Ações do post". */
  label: string;
  /** `separate` (padrão) com espaço entre os botões; `attached` colados, como uma barra única. */
  variant?: "separate" | "attached";
  /** Ocupa a largura toda, botões iguais. Bom no rodapé do celular. */
  fullWidth?: boolean;
  children: ReactNode;
};

/** Junta botões relacionados (Cancelar e Salvar, Anterior e Próximo). Pra escolher uma opção, use SegmentedControl ou ToggleGroup. */
export function ButtonGroup({ label, variant = "separate", fullWidth = false, className, children, ...rest }: ButtonGroupProps) {
  return (
    <div {...rest} role="group" aria-label={label} className={["yds-button-group", `yds-button-group--${variant}`, fullWidth && "yds-button-group--full", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
