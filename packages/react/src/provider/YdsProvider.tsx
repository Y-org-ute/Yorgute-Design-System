import { createContext, useContext, useMemo, type ReactNode } from "react";
import { messages, type YdsLocale, type YdsMessages } from "../i18n/messages.js";

type YdsContextValue = { locale: YdsLocale; messages: YdsMessages };

const YdsContext = createContext<YdsContextValue>({ locale: "pt-BR", messages: messages["pt-BR"] });

export type YdsProviderProps = {
  /** Idioma dos textos de interface. Padrão: pt-BR. */
  locale?: YdsLocale;
  /** Troca textos específicos sem mudar o idioma inteiro. */
  overrides?: Partial<YdsMessages>;
  children: ReactNode;
};

/**
 * Dá idioma aos componentes. O sotaque (tema) não passa por aqui:
 * ele é o atributo `data-sotaque` na raiz, pra funcionar até sem JavaScript.
 */
export function YdsProvider({ locale = "pt-BR", overrides, children }: YdsProviderProps) {
  const value = useMemo(
    () => ({ locale, messages: { ...messages[locale], ...overrides } }),
    [locale, overrides],
  );
  return <YdsContext.Provider value={value}>{children}</YdsContext.Provider>;
}

export function useYds() {
  return useContext(YdsContext);
}
