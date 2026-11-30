import { useEffect, useState } from "react";
import { useYds } from "../../provider/YdsProvider.js";

export type RelativeTimeProps = {
  /** A data (Date, ISO ou timestamp). */
  date: Date | string | number;
  /** `long` "há 2 horas" · `short` (padrão) "há 2 h" · `narrow` "2 h". */
  style?: "long" | "short" | "narrow";
  /** Depois de quantos dias vira data fixa ("12 de nov."). Padrão: 7. */
  absoluteAfterDays?: number;
  /** "Agora" pra quem passa nos testes e no servidor. Padrão: o relógio. */
  now?: Date | number;
  className?: string;
};

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]];

/**
 * "há 2 h", no idioma certo, num <time> com a data completa no title e no dateTime.
 * Atualiza sozinho a cada minuto. Passou de uma semana, mostra a data.
 */
export function RelativeTime({ date, style = "short", absoluteAfterDays = 7, now, className }: RelativeTimeProps) {
  const { locale } = useYds();
  const d = new Date(date);
  const [tick, setTick] = useState(() => (now ? new Date(now).getTime() : Date.now()));
  useEffect(() => {
    if (now) return;
    const t = setInterval(() => setTick(Date.now()), 60000);
    return () => clearInterval(t);
  }, [now]);
  const ref = now ? new Date(now).getTime() : tick;
  const diff = Math.round((d.getTime() - ref) / 1000);
  const abs = Math.abs(diff);
  let text: string;
  if (abs > absoluteAfterDays * 86400) {
    const sameYear = d.getFullYear() === new Date(ref).getFullYear();
    text = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", ...(sameYear ? {} : { year: "numeric" }) }).format(d);
  } else if (abs < 45) {
    text = new Intl.RelativeTimeFormat(locale, { numeric: "auto", style }).format(0, "second");
  } else {
    const [unit, secs] = UNITS.find(([, s]) => abs >= s) ?? ["second", 1];
    text = new Intl.RelativeTimeFormat(locale, { numeric: "auto", style }).format(Math.round(diff / secs), unit);
  }
  const full = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeStyle: "short" }).format(d);
  return <time dateTime={d.toISOString()} title={full} className={["yds-relative-time", className].filter(Boolean).join(" ")}>{text}</time>;
}
