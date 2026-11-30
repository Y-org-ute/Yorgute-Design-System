import { useEffect, useState, type HTMLAttributes, type ReactNode } from "react";
import { YdsProvider } from "../../provider/YdsProvider.js";
import type { YdsLocale, YdsMessages } from "../../i18n/messages.js";

export type Sotaque = "limpo" | "madrugada" | "yorgute" | "nebulosa" | "saudade" | (string & {});

export type ThemeProviderProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** O sotaque (tema). Os 5 de fábrica ou o nome de um seu. */
  sotaque?: Sotaque;
  /** Idioma dos textos de interface. */
  locale?: YdsLocale;
  overrides?: Partial<YdsMessages>;
  /**
   * `true` aplica o sotaque na página inteira (no <html>). `false` (padrão) aplica só dentro desta caixa:
   * dá pra ter uma área Madrugada numa página Limpo. Os overlays abertos aqui dentro herdam o sotaque.
   */
  global?: boolean;
  children: ReactNode;
};

/**
 * Sotaque e idioma num lugar só. Junta o YdsProvider com o atributo `data-sotaque`.
 * Antes: ThemeToggle e o tema lido do app.
 */
export function ThemeProvider({ sotaque, locale, overrides, global = false, className, children, ...rest }: ThemeProviderProps) {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!global || !sotaque) return;
    const root = document.documentElement;
    const before = root.dataset.sotaque;
    root.dataset.sotaque = sotaque;
    return () => {
      if (before) root.dataset.sotaque = before;
      else delete root.dataset.sotaque;
    };
  }, [global, sotaque]);

  if (global) return <YdsProvider locale={locale} overrides={overrides}>{children}</YdsProvider>;
  return (
    <div {...rest} ref={setBox} data-sotaque={sotaque} className={["yds-theme", className].filter(Boolean).join(" ")}>
      <YdsProvider locale={locale} overrides={overrides} portalContainer={box}>{children}</YdsProvider>
    </div>
  );
}
