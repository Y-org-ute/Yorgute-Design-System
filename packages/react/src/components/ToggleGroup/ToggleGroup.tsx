import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ComponentProps, ReactNode } from "react";

export type ToggleGroupProps = Omit<ComponentProps<typeof BaseToggleGroup>, "className" | "value" | "defaultValue" | "onValueChange"> & {
  /** O que o grupo controla, pro leitor de tela: "Formatação". */
  "aria-label": string;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Vários ligados ao mesmo tempo (negrito + itálico). Sem isso, só um (ou nenhum). */
  multiple?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Botões que ligam e desligam, sozinhos ou em grupo: formatação de texto, filtros rápidos.
 * Setas andam entre eles. Pra uma escolha obrigatória que muda a visualização, use SegmentedControl.
 */
export function ToggleGroup({ value, defaultValue, onValueChange, className, children, ...rest }: ToggleGroupProps) {
  return (
    <BaseToggleGroup
      {...rest}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (v) => onValueChange(v as string[]) : undefined}
      className={["yds-toggle-group", className].filter(Boolean).join(" ")}
    >
      {children}
    </BaseToggleGroup>
  );
}

export type ToggleProps = Omit<ComponentProps<typeof BaseToggle>, "className"> & {
  /** Ícone antes do texto. Com ícone e sem texto, passe `aria-label`. */
  icon?: ReactNode;
  className?: string;
};

/** Botão liga/desliga (aria-pressed). Sozinho ou dentro de um ToggleGroup. */
export function Toggle({ icon, children, className, ...rest }: ToggleProps) {
  return (
    <BaseToggle {...rest} className={["yds-toggle", !children && "yds-toggle--icon", className].filter(Boolean).join(" ")}>
      {icon ? <span className="yds-toggle__icon" aria-hidden="true">{icon}</span> : null}
      {children}
    </BaseToggle>
  );
}
