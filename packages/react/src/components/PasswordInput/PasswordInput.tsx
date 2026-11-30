import { useState, type KeyboardEvent } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { EyeIcon, EyeOffIcon } from "../../icons/internal.js";
import { TextInput, type TextInputProps } from "../TextInput/TextInput.js";

export type PasswordInputProps = Omit<TextInputProps, "type" | "endAction" | "clearable"> & {
  /** `current-password` (padrão, pra entrar) ou `new-password` (pra criar: o navegador sugere uma forte). */
  autoComplete?: "current-password" | "new-password";
};

/**
 * Senha com botão de mostrar e esconder, e aviso de Caps Lock ligado.
 * Nunca bloqueie colar: gerenciador de senha precisa disso.
 */
export function PasswordInput({ autoComplete = "current-password", onKeyDown, onKeyUp, ...props }: PasswordInputProps) {
  const { messages } = useYds();
  const [visible, setVisible] = useState(false);
  const [caps, setCaps] = useState(false);
  const check = (e: KeyboardEvent<HTMLInputElement>) => setCaps(e.getModifierState?.("CapsLock") ?? false);
  return (
    <div className="yds-password">
      <TextInput
        spellCheck={false}
        autoCapitalize="none"
        {...props}
        autoComplete={autoComplete}
        type={visible ? "text" : "password"}
        clearable={false}
        onKeyDown={(e) => { check(e); onKeyDown?.(e); }}
        onKeyUp={(e) => { check(e); onKeyUp?.(e); }}
        endAction={
          <button
            type="button"
            className="yds-password__toggle"
            aria-pressed={visible}
            aria-label={visible ? messages.hidePassword : messages.showPassword}
            onClick={() => setVisible((v) => !v)}
            disabled={props.disabled}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        }
      />
      {caps ? <p className="yds-password__caps" role="status">{messages.capsLock}</p> : null}
    </div>
  );
}
