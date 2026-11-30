import { useState, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { ChatIcon, HeartIcon } from "../../icons/internal.js";

export type ReactionBarProps = {
  likes: number;
  replies?: number;
  /** Eu curti? */
  liked?: boolean;
  onToggleLike?: () => void;
  /** Abre a resposta ou a conversa. */
  onReply?: () => void;
  /** Composer de resposta aberto: o balão fica marcado. */
  replyActive?: boolean;
  /** Troca o número de respostas por um texto ("Responder"). */
  replyLabel?: ReactNode;
  hideLike?: boolean;
  hideReply?: boolean;
  /** Só mostra os números, sem botão (ex.: dentro de um card que já é link). */
  readOnly?: boolean;
  className?: string;
};

/**
 * Curtir e responder, sempre nessa ordem: coração primeiro, balão depois. Números compactos no idioma
 * (1,2 mil), coração dá um pulinho ao curtir (some com movimento reduzido). Antes: InteractionBar.
 */
export function ReactionBar({ likes, replies = 0, liked = false, onToggleLike, onReply, replyActive = false, replyLabel, hideLike = false, hideReply = false, readOnly = false, className }: ReactionBarProps) {
  const { messages, locale } = useYds();
  const [pop, setPop] = useState(false);
  const fmt = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 });
  const like = (
    <>
      <span className={["yds-reactions__icon", pop && "yds-reactions__icon--pop"].filter(Boolean).join(" ")} aria-hidden="true" onAnimationEnd={() => setPop(false)}><HeartIcon filled={liked} /></span>
      <span aria-hidden="true">{fmt.format(likes)}</span>
      <span className="yds-visually-hidden">{readOnly ? messages.likes(likes) : `${messages.like}, ${messages.likes(likes)}`}</span>
    </>
  );
  const reply = (
    <>
      <span className="yds-reactions__icon" aria-hidden="true"><ChatIcon /></span>
      {replyLabel ? <span>{replyLabel}</span> : <span aria-hidden="true">{fmt.format(replies)}</span>}
      {replyLabel ? null : <span className="yds-visually-hidden">{readOnly ? messages.replies(replies) : `${messages.reply}, ${messages.replies(replies)}`}</span>}
    </>
  );
  return (
    <div className={["yds-reactions", className].filter(Boolean).join(" ")}>
      {hideLike ? null : readOnly ? (
        <span className={["yds-reactions__chip", liked && "yds-reactions__chip--liked"].filter(Boolean).join(" ")}>{like}</span>
      ) : (
        <button
          type="button"
          aria-pressed={liked}
          className={["yds-reactions__chip", "yds-reactions__chip--action", liked && "yds-reactions__chip--liked"].filter(Boolean).join(" ")}
          onClick={() => { if (!liked) setPop(true); onToggleLike?.(); }}
        >
          {like}
        </button>
      )}
      {hideReply ? null : readOnly ? (
        <span className="yds-reactions__chip">{reply}</span>
      ) : (
        <button type="button" aria-expanded={onReply && replyActive !== undefined ? replyActive : undefined} className={["yds-reactions__chip", "yds-reactions__chip--action", replyActive && "yds-reactions__chip--active"].filter(Boolean).join(" ")} onClick={onReply}>
          {reply}
        </button>
      )}
    </div>
  );
}
