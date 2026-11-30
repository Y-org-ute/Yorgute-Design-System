import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type CharacterCountProps = Omit<HTMLAttributes<HTMLParagraphElement>, "children"> & {
  /** O texto atual do campo. */
  value: string;
  /** Limite de caracteres. */
  max: number;
  /** A partir de quantos restantes o leitor de tela começa a avisar. Padrão: 20% do limite. */
  warnAt?: number;
};

/**
 * Contador "Faltam 12 caracteres" pra qualquer campo com limite. Passou do limite, fica vermelho
 * e diz quantos sobram (o campo não corta o que a pessoa digitou). Ligue com `aria-describedby` no campo.
 * O Textarea já tem um embutido (`maxLength` + `showCount`).
 */
export function CharacterCount({ value, max, warnAt, className, ...rest }: CharacterCountProps) {
  const { messages } = useYds();
  const left = max - [...value].length;
  const over = left < 0;
  const threshold = warnAt ?? Math.ceil(max * 0.2);
  const text = over ? messages.charactersOver(-left) : messages.charactersLeft(left);
  // Anuncia só perto do limite e com um respiro, pra não falar a cada tecla.
  const [spoken, setSpoken] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    clearTimeout(timer.current);
    if (left > threshold) { setSpoken(""); return; }
    timer.current = setTimeout(() => setSpoken(text), 600);
    return () => clearTimeout(timer.current);
  }, [text, left, threshold]);
  return (
    <p {...rest} className={["yds-count", left <= threshold && "yds-count--near", over && "yds-count--over", className].filter(Boolean).join(" ")}>
      <span aria-hidden="true">{text}</span>
      <span className="yds-visually-hidden" aria-live="polite">{spoken}</span>
    </p>
  );
}
