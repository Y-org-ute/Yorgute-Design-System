import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { Avatar, type AvatarSize } from "../Avatar/Avatar.js";

export type AvatarGroupItem = { name: string; src?: string | null };

export type AvatarGroupProps = HTMLAttributes<HTMLDivElement> & {
  people: AvatarGroupItem[];
  /** Quantos aparecem antes do "+N". Padrão: 3. */
  max?: number;
  size?: Exclude<AvatarSize, "xl">;
  /** Texto ao lado, ex.: "curtiram seu post". */
  label?: ReactNode;
};

/** Rostinhos empilhados com "+N". Pra abrir a lista completa, envolva num Popover (lote 3). */
export function AvatarGroup({ people, max = 3, size = "sm", label, className, ...rest }: AvatarGroupProps) {
  const { messages } = useYds();
  const shown = people.slice(0, max);
  const hidden = people.length - shown.length;
  const names = shown.map((p) => p.name).join(", ") + (hidden > 0 ? `, ${messages.moreAvatars(hidden)}` : "");
  return (
    <div {...rest} className={["yds-avatar-group", `yds-avatar-group--${size}`, className].filter(Boolean).join(" ")}>
      <span className="yds-avatar-group__faces" role="img" aria-label={names}>
        {shown.map((p, i) => (
          <Avatar key={`${p.name}-${i}`} name={p.name} src={p.src} size={size} decorative className="yds-avatar-group__avatar" />
        ))}
        {hidden > 0 ? <span className="yds-avatar yds-avatar-group__more" aria-hidden="true">+{hidden}</span> : null}
      </span>
      {label ? <span className="yds-avatar-group__label">{label}</span> : null}
    </div>
  );
}
