/** Textos de interface dos componentes. Nenhum componente escreve texto fixo: tudo vem daqui. */
export type YdsLocale = "pt-BR" | "en" | "es";

export type YdsMessages = {
  loading: string;
};

export const messages: Record<YdsLocale, YdsMessages> = {
  "pt-BR": { loading: "Carregando" },
  en: { loading: "Loading" },
  es: { loading: "Cargando" },
};
