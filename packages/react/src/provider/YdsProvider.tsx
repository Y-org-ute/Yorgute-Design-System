import { createContext, useContext, useMemo, type ReactNode } from "react";
import { messages, type YdsLocale, type YdsMessages } from "../i18n/messages.js";

type YdsContextValue = {
  locale: YdsLocale;
  messages: YdsMessages;
  /** Onde os overlays (Dialog, Menu, Popover...) se abrem. Dentro de um ThemeProvider com sotaque próprio, é a caixa dele. */
  portalContainer?: HTMLElement | null;
};

const YdsContext = createContext<YdsContextValue>({ locale: "pt-BR", messages: messages["pt-BR"] });

export type YdsProviderProps = {
  /** Idioma dos textos de interface. Padrão: pt-BR. */
  locale?: YdsLocale;
  /** Troca textos específicos sem mudar o idioma inteiro. */
  overrides?: Partial<YdsMessages>;
  /** Uso interno do ThemeProvider. */
  portalContainer?: HTMLElement | null;
  children: ReactNode;
};

/**
 * Dá idioma aos componentes. O sotaque (tema) não passa por aqui:
 * ele é o atributo `data-sotaque` na raiz, pra funcionar até sem JavaScript.
 * Quer sotaque e idioma num lugar só? Use o ThemeProvider.
 */
export function YdsProvider({ locale, overrides, portalContainer, children }: YdsProviderProps) {
  const parent = useContext(YdsContext);
  const value = useMemo(() => {
    const l = locale ?? parent.locale;
    return { locale: l, messages: { ...messages[l], ...overrides }, portalContainer: portalContainer ?? parent.portalContainer };
  }, [locale, overrides, portalContainer, parent]);
  return <YdsContext.Provider value={value}>{children}</YdsContext.Provider>;
}

export function useYds() {
  return useContext(YdsContext);
}

/** Pros overlays: abrem dentro do ThemeProvider mais próximo, pra herdar o sotaque dele. */
export function usePortalContainer() {
  return useContext(YdsContext).portalContainer ?? undefined;
}
