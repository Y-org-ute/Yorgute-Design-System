import { useState, type ImgHTMLAttributes, type ReactNode, type Ref } from "react";

export type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "onError" | "alt"> & {
  /** Obrigatório. Descreva o que a imagem mostra; use "" só se ela for enfeite. */
  alt: string;
  /** Imagem usada se a original falhar (404, link expirado). */
  fallbackSrc?: string;
  /** Ou um conteúdo no lugar (ex.: o avatar colorido do Yorgute). Vale quando não há fallbackSrc. */
  fallback?: ReactNode;
  /** `cover` corta pra preencher; `contain` (padrão) mostra inteira, na proporção dela. */
  fit?: "contain" | "cover";
  onError?: () => void;
  ref?: Ref<HTMLImageElement>;
};

/**
 * Imagem na proporção dela, sem caixa de altura fixa (regra do Yorgute).
 * Passe width e height reais: o navegador reserva o espaço antes de carregar e a página não pula.
 */
export function Image({ alt, fallbackSrc, fallback, fit = "contain", loading = "lazy", decoding = "async", className, src, onError, ref, ...rest }: ImageProps) {
  const [stage, setStage] = useState<"src" | "fallbackSrc" | "fallback">("src");
  const current = stage === "src" ? src : stage === "fallbackSrc" ? fallbackSrc : undefined;
  const handleError = () => {
    onError?.();
    if (stage === "src" && fallbackSrc) setStage("fallbackSrc");
    else setStage("fallback");
  };
  const classes = ["yds-image", `yds-image--${fit}`, className].filter(Boolean).join(" ");
  if (stage === "fallback" || !current) {
    return fallback ? <span className={`${classes} yds-image--fallback`} role={alt ? "img" : undefined} aria-label={alt || undefined}>{fallback}</span> : <span className={`${classes} yds-image--empty`} role={alt ? "img" : undefined} aria-label={alt || undefined} style={{ aspectRatio: rest.width && rest.height ? `${rest.width} / ${rest.height}` : undefined }} />;
  }
  return <img {...rest} ref={ref} src={current} alt={alt} loading={loading} decoding={decoding} className={classes} onError={handleError} />;
}
