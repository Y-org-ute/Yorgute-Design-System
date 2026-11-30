import { NumberField } from "@base-ui/react/number-field";
import type { ComponentProps } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { useFieldControlProps } from "../Field/Field.js";
import { MinusIcon, PlusIcon } from "../../icons/internal.js";

export type NumberInputProps = Omit<ComponentProps<typeof NumberField.Root>, "className" | "id"> & {
  id?: string;
  placeholder?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  /** Esconde os botões de − e + (setas do teclado continuam funcionando). */
  hideButtons?: boolean;
  className?: string;
};

/**
 * Número com botões de − e +, setas do teclado (Shift pula de 10) e formatação no idioma
 * (1.234,5 em pt-BR). Use `format` pra moeda ou porcentagem.
 */
export function NumberInput({ id, placeholder, "aria-describedby": describedBy, "aria-invalid": invalidProp, hideButtons = false, className, locale, ...rest }: NumberInputProps) {
  const { messages, locale: uiLocale } = useYds();
  const control = useFieldControlProps({ id, "aria-describedby": describedBy, "aria-invalid": invalidProp, required: rest.required, disabled: rest.disabled });
  return (
    <NumberField.Root {...rest} id={control.id} locale={locale ?? uiLocale} required={control.required} disabled={control.disabled} className={["yds-number", className].filter(Boolean).join(" ")}>
      <NumberField.Group className={["yds-control", "yds-number__group", control["aria-invalid"] && "yds-control--invalid", control.disabled && "yds-control--disabled"].filter(Boolean).join(" ")}>
        {hideButtons ? null : <NumberField.Decrement className="yds-number__step" aria-label={messages.decrease}><MinusIcon /></NumberField.Decrement>}
        <NumberField.Input className="yds-control__input yds-number__input" placeholder={placeholder} aria-describedby={control["aria-describedby"]} aria-invalid={control["aria-invalid"]} />
        {hideButtons ? null : <NumberField.Increment className="yds-number__step" aria-label={messages.increase}><PlusIcon /></NumberField.Increment>}
      </NumberField.Group>
    </NumberField.Root>
  );
}
