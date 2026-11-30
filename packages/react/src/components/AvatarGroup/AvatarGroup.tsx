import type { HTMLAttributes, ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { Avatar, type AvatarSize } from "../Avatar/Avatar.js";
import { Popover } from "../Popover/Popover.js";

export type AvatarGroupItem = { name: string; src?: string | null };

export type AvatarGroupProps = HTMLAttributes<HTMLDivElement> & {
  people: AvatarGroupItem[];
  /** Quantos aparecem antes do "+N". Padrão: 3. */
  max?: number;
  size?: Exclude<AvatarSize, "xl">;
  /** Texto ao lado, ex.: "curtiram seu post". */
  label?: ReactNode;
  /** Os rostinhos viram botão que abre a lista completa (Popover). Padrão: false. */
  expandable?: boolean;
  /** Título da lista completa. Padrão: "Pessoas", no idioma. */
  listTitle?: ReactNode;
};

/** Rostinhos empilhados com "+N". Pra abrir a lista completa, envolva num Popover (lote 3). */
export function AvatarGroup({ people, max = 3, size = "sm", label, expandable = false, listTitle, className, ...rest }: AvatarGroupProps) {
  const { messages } = useYds();
  const shown = people.slice(0, max);
  const hidden = people.length - shown.length;
  const names = shown.map((p) => p.name).join(", ") + (hidden > 0 ? `, ${messages.moreAvatars(hidden)}` : "");
  const faces = (
    <>
      {shown.map((p, i) => (
        <Avatar key={`${p.name}-${i}`} name={p.name} src={p.src} size={size} decorative className="yds-avatar-group__avatar" />
      ))}
      {hidden > 0 ? <span className="yds-avatar yds-avatar-group__more" aria-hidden="true">+{hidden}</span> : null}
    </>
  );
  return (
    <div {...rest} className={["yds-avatar-group", `yds-avatar-group--${size}`, className].filter(Boolean).join(" ")}>
      {expandable ? (
        <Popover
          title={listTitle ?? messages.people}
          trigger={<button type="button" className="yds-avatar-group__faces yds-avatar-group__button" aria-label={names}>{faces}</button>}
        >
          <ul className="yds-avatar-group__list">
            {people.map((p, i) => (
              <li key={`${p.name}-${i}`}><Avatar name={p.name} src={p.src} size="md" decorative /><span>{p.name}</span></li>
            ))}
          </ul>
        </Popover>
      ) : (
        <span className="yds-avatar-group__faces" role="img" aria-label={names}>{faces}</span>
      )}
      {label ? <span className="yds-avatar-group__label">{label}</span> : null}
    </div>
  );
}
