import { OTPField } from "@base-ui/react/otp-field";
import type { ComponentProps } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { useFieldControlProps } from "../Field/Field.js";

export type OTPInputProps = Omit<ComponentProps<typeof OTPField.Root>, "length" | "children" | "className"> & {
  /** Quantos caracteres o código tem. Padrão: 6. */
  length?: number;
  className?: string;
};

/**
 * Código de verificação (email, 2FA), uma casinha por caractere. Colar o código inteiro funciona,
 * e o navegador sugere o código do SMS sozinho. Use dentro de um Field pra ter rótulo e erro.
 */
export function OTPInput({ length = 6, className, ...props }: OTPInputProps) {
  const { messages } = useYds();
  const control = useFieldControlProps(props);
  const invalid = Boolean(control["aria-invalid"]);
  return (
    <OTPField.Root
      {...control}
      length={length}
      className={["yds-otp", invalid && "yds-otp--invalid", className].filter(Boolean).join(" ")}
    >
      {Array.from({ length }, (_, i) => (
        <OTPField.Input key={i} className="yds-otp__slot" aria-label={i === 0 ? undefined : messages.codeChar(i + 1, length)} />
      ))}
    </OTPField.Root>
  );
}
