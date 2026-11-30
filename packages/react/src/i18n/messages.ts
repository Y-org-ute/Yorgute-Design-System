/** Textos de interface dos componentes. Nenhum componente escreve texto fixo: tudo vem daqui. */
export type YdsLocale = "pt-BR" | "en" | "es";

export type YdsMessages = {
  loading: string;
  /** Selo de crédito: "Feito com" + Yorgute DS. */
  madeWith: string;
  /** Leitor de tela, ao lado do asterisco de campo obrigatório. */
  required: string;
  /** Botão de limpar campo (a borracha). */
  clear: string;
  /** Aviso pro leitor de tela em links que abrem em outra aba. */
  opensInNewTab: string;
  /** Contador de caracteres: (usados, máximo). */
  characterCount: (used: number, max: number) => string;
};

export const messages: Record<YdsLocale, YdsMessages> = {
  "pt-BR": {
    loading: "Carregando",
    madeWith: "Feito com",
    required: "obrigatório",
    clear: "Limpar",
    opensInNewTab: "abre em outra aba",
    characterCount: (used, max) => `${used} de ${max} caracteres`,
  },
  en: {
    loading: "Loading",
    madeWith: "Made with",
    required: "required",
    clear: "Clear",
    opensInNewTab: "opens in a new tab",
    characterCount: (used, max) => `${used} of ${max} characters`,
  },
  es: {
    loading: "Cargando",
    madeWith: "Hecho con",
    required: "obligatorio",
    clear: "Borrar",
    opensInNewTab: "se abre en otra pestaña",
    characterCount: (used, max) => `${used} de ${max} caracteres`,
  },
};
