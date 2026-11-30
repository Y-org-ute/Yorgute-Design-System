import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { useMemo, useRef, type ReactNode } from "react";
import { useYds, usePortalContainer } from "../../provider/YdsProvider.js";
import { useFieldControlProps } from "../Field/Field.js";
import { CheckIcon, ChevronDownIcon, EraserIcon } from "../../icons/internal.js";

export type ComboboxOption = { value: string; label: string; description?: string; disabled?: boolean };

export type ComboboxProps = {
  options: ComboboxOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  /** Nome pro envio em formulário. */
  name?: string;
  /** Texto quando a busca não encontra nada. Padrão: "Nada encontrado". */
  emptyText?: ReactNode;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  className?: string;
};

/**
 * Select com busca: digite pra filtrar, setas pra escolher, Enter confirma, Esc fecha.
 * Use quando a lista passa de uns 10 itens (cidades, espaços, pessoas). Lista curta: Select.
 */
export function Combobox({ options, value, defaultValue, onValueChange, placeholder, name, emptyText, className, ...props }: ComboboxProps) {
  const portal = usePortalContainer();
  const { messages } = useYds();
  const control = useFieldControlProps(props);
  const group = useRef<HTMLDivElement>(null);
  const items = useMemo(() => BaseCombobox.createItems(options, { getValue: (o) => o.value, getLabel: (o) => o.label }), [options]);
  return (
    <BaseCombobox.Root
      items={items}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => onValueChange?.((v as string | null) ?? null)}
      name={name}
      required={control.required}
      disabled={control.disabled}
    >
      <BaseCombobox.InputGroup ref={group} className={["yds-control", "yds-combobox", control["aria-invalid"] && "yds-control--invalid", control.disabled && "yds-control--disabled", className].filter(Boolean).join(" ")}>
        <BaseCombobox.Input
          id={control.id}
          placeholder={placeholder}
          aria-describedby={control["aria-describedby"]}
          aria-invalid={control["aria-invalid"]}
          className="yds-control__input"
        />
        <BaseCombobox.Clear className="yds-control__clear" aria-label={messages.clear}><EraserIcon /></BaseCombobox.Clear>
        <BaseCombobox.Trigger className="yds-combobox__trigger" aria-label={messages.openList}><ChevronDownIcon /></BaseCombobox.Trigger>
      </BaseCombobox.InputGroup>
      <BaseCombobox.Portal container={portal}>
        <BaseCombobox.Positioner anchor={group} align="start" sideOffset={4} collisionPadding={8} className="yds-floating">
          <BaseCombobox.Popup className="yds-menu yds-combobox__popup">
            <BaseCombobox.Empty className="yds-combobox__empty">{emptyText ?? messages.noResults}</BaseCombobox.Empty>
            <BaseCombobox.List className="yds-combobox__list">
              {(o: ComboboxOption) => (
                <BaseCombobox.Item key={o.value} value={o.value} disabled={o.disabled} className="yds-menu__item yds-combobox__item">
                  <span className="yds-combobox__text">
                    <span>{o.label}</span>
                    {o.description ? <span className="yds-combobox__description">{o.description}</span> : null}
                  </span>
                  <BaseCombobox.ItemIndicator className="yds-menu__icon"><CheckIcon /></BaseCombobox.ItemIndicator>
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  );
}
