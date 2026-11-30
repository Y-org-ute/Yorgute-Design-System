/** Textos de interface dos componentes. Nenhum componente escreve texto fixo: tudo vem daqui. */
export type YdsLocale = "pt-BR" | "en" | "es";

export type YdsMessages = {
  loading: string;
  /** Selo de crédito: "Feito com" + Yorgute DS. */
  madeWith: string;
};

export const messages: Record<YdsLocale, YdsMessages> = {
  "pt-BR": { loading: "Carregando", madeWith: "Feito com" },
  en: { loading: "Loading", madeWith: "Made with" },
  es: { loading: "Cargando", madeWith: "Hecho con" },
};
