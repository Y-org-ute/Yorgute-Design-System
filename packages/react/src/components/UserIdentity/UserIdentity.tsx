import type { ReactNode } from "react";
import { Avatar } from "../Avatar/Avatar.js";

export type UserIdentityProps = {
  /** O @ sem a arroba. */
  handle: string;
  /** Nome de exibição. Só aparece se for diferente do @ (sem repetir "ana @ana"). */
  name?: string | null;
  avatarSrc?: string | null;
  /** Leva pro perfil. O link é o bloco todo, com um nome só pro leitor de tela. */
  href?: string;
  /** Linha de baixo ou ao lado: "há 2 h", "Síndica do Surf BH". */
  meta?: ReactNode;
  /** Selo depois do nome (verificado, fundadora). Passe com texto pro leitor de tela. */
  badge?: ReactNode;
  /** `sm` (linha de comentário) · `md` (cabeçalho de post, padrão) · `lg` (perfil). */
  size?: "sm" | "md" | "lg";
  className?: string;
};

const hasDistinctName = (handle: string, name?: string | null) => {
  const n = name?.trim();
  return Boolean(n) && n!.toLowerCase().replace(/\s+/g, "") !== handle.toLowerCase();
};

/** Quem é a pessoa: avatar, nome em negrito e @. A identidade padrão de autor em todo lugar. Antes: UserIdentity + UserHandle. */
export function UserIdentity({ handle, name, avatarSrc, href, meta, badge, size = "md", className }: UserIdentityProps) {
  const distinct = hasDistinctName(handle, name);
  const display = distinct ? name!.trim() : `@${handle}`;
  const body = (
    <>
      <Avatar name={distinct ? name!.trim() : handle} src={avatarSrc ?? undefined} size={size === "lg" ? "lg" : size === "sm" ? "sm" : "md"} decorative />
      <span className="yds-identity__text">
        <span className="yds-identity__line">
          <span className="yds-identity__name">{display}</span>
          {badge ? <span className="yds-identity__badge">{badge}</span> : null}
          {distinct ? <span className="yds-identity__handle">@{handle}</span> : null}
        </span>
        {meta ? <span className="yds-identity__meta">{meta}</span> : null}
      </span>
    </>
  );
  const cls = ["yds-identity", `yds-identity--${size}`, className].filter(Boolean).join(" ");
  return href ? <a href={href} className={[cls, "yds-identity--link"].join(" ")}>{body}</a> : <span className={cls}>{body}</span>;
}
