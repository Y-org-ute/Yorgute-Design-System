import type { KeyboardEvent } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { SearchIcon } from "../../icons/internal.js";
import { TextInput, type TextInputProps } from "../TextInput/TextInput.js";
import { useField } from "../Field/Field.js";

export type SearchInputProps = Omit<TextInputProps, "type" | "startIcon"> & {
  /** Enter dispara a busca com o texto atual. */
  onSearch?: (query: string) => void;
};

/**
 * Campo de busca: lupa, borracha pra limpar, Esc tira o foco e o teclado do celular mostra "Buscar".
 * Sem Field em volta, o nome vem de `aria-label` (padrão: "Buscar"). Pra escolher de uma lista, use Combobox.
 */
export function SearchInput({ onSearch, onKeyDown, ...props }: SearchInputProps) {
  const { messages } = useYds();
  const field = useField();
  const named = field || props.id || props["aria-labelledby"];
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (!e.defaultPrevented && e.key === "Enter") onSearch?.(e.currentTarget.value);
  };
  return (
    <TextInput
      aria-label={named ? undefined : messages.search}
      enterKeyHint="search"
      autoComplete="off"
      {...props}
      type="search"
      startIcon={<SearchIcon />}
      className={["yds-search", props.className].filter(Boolean).join(" ")}
      onKeyDown={handleKeyDown}
    />
  );
}
