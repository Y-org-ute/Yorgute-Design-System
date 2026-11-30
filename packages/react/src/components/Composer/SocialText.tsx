import { Fragment, type ReactNode } from "react";

export type SocialTextProps = {
  /** O texto cru do post. */
  text: string;
  /** Link de cada @menção. Sem isso, a menção vira só negrito. */
  mentionHref?: (handle: string) => string;
  /** Link de cada #hashtag. */
  hashtagHref?: (tag: string) => string;
  /** Links http(s) viram clicáveis. Padrão: true. */
  linkify?: boolean;
  className?: string;
};

const TOKEN = /(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])|(^|[\s(])([@#])([\p{L}\p{N}_]{1,40})/gu;

/** Mostra o texto de um post com @menção, #hashtag e links clicáveis. Nunca injeta HTML: só texto e <a>. */
export function SocialText({ text, mentionHref, hashtagHref, linkify = true, className }: SocialTextProps) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (m[1]) {
      if (!linkify) continue;
      out.push(text.slice(last, start));
      out.push(<a key={key++} className="yds-social__link" href={m[1]} rel="noopener noreferrer nofollow" target="_blank">{m[1].replace(/^https?:\/\//, "")}</a>);
      last = start + m[1].length;
    } else {
      const lead = m[2] ?? "";
      const sigil = m[3];
      const word = m[4];
      const tokStart = start + lead.length;
      out.push(text.slice(last, tokStart));
      const href = sigil === "@" ? mentionHref?.(word) : hashtagHref?.(word);
      const cls = sigil === "@" ? "yds-social__mention" : "yds-social__hashtag";
      out.push(href ? <a key={key++} className={cls} href={href}>{sigil}{word}</a> : <strong key={key++} className={cls}>{sigil}{word}</strong>);
      last = tokStart + 1 + word.length;
    }
  }
  out.push(text.slice(last));
  return <p className={["yds-social", className].filter(Boolean).join(" ")}>{out.map((n, i) => <Fragment key={`t${i}`}>{n}</Fragment>)}</p>;
}
