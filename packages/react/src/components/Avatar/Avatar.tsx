import { useState, type HTMLAttributes } from "react";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

export type AvatarProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  src?: string | null;
  /** Nome da pessoa ou do espaço: vira as iniciais, a cor do fundo e o texto pro leitor de tela. */
  name: string;
  /** `sm` 24 (uma inicial) · `md` 32 · `lg` 40 · `xl` 96. */
  size?: AvatarSize;
  shape?: "circle" | "square";
  /** Ao lado do nome escrito, o avatar é só enfeite: o leitor de tela pula. */
  decorative?: boolean;
};

const PALETTE = 5;

/**
 * Mesmo nome, mesma cor, sempre. Hash FNV-1a: espalha os nomes por igual nas 5 cores
 * (o hash antigo, de multiplicar por 31, caía quase sempre na mesma cor).
 */
export function avatarColorIndex(name: string) {
  let hash = 0x811c9dc5;
  for (const ch of name) {
    hash ^= ch.codePointAt(0)!;
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash % PALETTE;
}

export function initials(name: string) {
  const words = name.replace(/^@/, "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const first = [...words[0]][0] ?? "";
  const last = words.length > 1 ? [...words[words.length - 1]][0] ?? "" : "";
  return (first + last).toLocaleUpperCase("pt-BR");
}

/**
 * Foto de pessoa ou de espaço. Sem foto, ou se a foto quebrar, mostra as iniciais
 * num fundo de cor fixa pelo nome (nada de imagem quebrada nem círculo vazio).
 */
export function Avatar({ src, name, size = "md", shape = "circle", decorative = false, className, ...rest }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      {...rest}
      className={["yds-avatar", `yds-avatar--${size}`, `yds-avatar--${shape}`, !showImage && `yds-avatar--c${avatarColorIndex(name)}`, className].filter(Boolean).join(" ")}
    >
      {showImage ? (
        <img className="yds-avatar__img" src={src!} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : (
        <span className="yds-avatar__initials" aria-hidden="true">{size === "sm" ? initials(name).slice(0, 1) : initials(name)}</span>
      )}
    </span>
  );
}
