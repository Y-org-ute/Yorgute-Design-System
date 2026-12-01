import { useEffect, useState, type HTMLAttributes, type ReactNode } from "react";
import { YdsProvider } from "../../provider/YdsProvider.js";
import type { YdsLocale, YdsMessages } from "../../i18n/messages.js";

export type Tema = "limpo" | "madrugada" | "yorgute" | "nebulosa" | "saudade" | (string & {});

/** @deprecated Use `Tema`. O nome antigo continua até a 1.0. */
export type Sotaque = Tema;

export type ThemeProviderProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** O tema. Os 5 de fábrica ou o nome de um seu. */
  tema?: Tema;
  /** @deprecated Use `tema`. O nome antigo continua funcionando até a 1.0. */
  sotaque?: Tema;
  /** Idioma dos textos de interface. */
  locale?: YdsLocale;
  overrides?: Partial<YdsMessages>;
  /**
   * `true` aplica o tema na página inteira (no <html>). `false` (padrão) aplica só dentro desta caixa:
   * dá pra ter uma área Madrugada numa página Limpo. Os overlays abertos aqui dentro herdam o tema.
   */
  global?: boolean;
  children: ReactNode;
};

/**
 * Tema e idioma num lugar só. Junta o YdsProvider com o atributo `data-tema`.
 * Antes: ThemeToggle e o tema lido do app.
 */
export function ThemeProvider({ tema: temaProp, sotaque, locale, overrides, global = false, className, children, ...rest }: ThemeProviderProps) {
  const tema = temaProp ?? sotaque;
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!global || !tema) return;
    const root = document.documentElement;
    const before = root.dataset.tema;
    // data-sotaque é o nome antigo: se a página ainda usa, sai de cena enquanto este tema vale.
    const legado = root.dataset.sotaque;
    root.dataset.tema = tema;
    if (legado !== undefined) delete root.dataset.sotaque;
    return () => {
      if (before) root.dataset.tema = before;
      else delete root.dataset.tema;
      if (legado !== undefined) root.dataset.sotaque = legado;
    };
  }, [global, tema]);

  if (global) return <YdsProvider locale={locale} overrides={overrides}>{children}</YdsProvider>;
  return (
    <div {...rest} ref={setBox} data-tema={tema} className={["yds-theme", className].filter(Boolean).join(" ")}>
      <YdsProvider locale={locale} overrides={overrides} portalContainer={box}>{children}</YdsProvider>
    </div>
  );
}
