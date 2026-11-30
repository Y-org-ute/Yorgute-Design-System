import type { HTMLAttributes, ReactNode } from "react";

export type CoverProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  /** Imagem de capa. Sem imagem, usa um fundo da cor principal. */
  src?: string | null;
  /** Descreva a imagem, ou "" se for só enfeite. */
  alt?: string;
  title: ReactNode;
  /** Linha abaixo do título (ex.: @slug · 120 membros). */
  subtitle?: ReactNode;
  /** Avatar ou miniatura do espaço, ao lado do título. */
  media?: ReactNode;
  /** Botões à direita. */
  actions?: ReactNode;
  /** Crédito da foto (ex.: Unsplash), no canto de cima. */
  credit?: ReactNode;
};

/**
 * Capa de espaço ou perfil: o "cover-blur" do Yorgute, com a própria imagem desfocada no fundo
 * e a nítida no topo, título, subtítulo e ações. Junta Cover e SpaceCoverHeader.
 */
export function Cover({ src, alt = "", title, subtitle, media, actions, credit, className, ...rest }: CoverProps) {
  return (
    <section {...rest} className={["yds-cover", !src && "yds-cover--empty", className].filter(Boolean).join(" ")}>
      <div className="yds-cover__art">
        {src ? (
          <>
            <img className="yds-cover__blur" src={src} alt="" aria-hidden="true" />
            <img className="yds-cover__img" src={src} alt={alt} />
          </>
        ) : null}
        {credit ? <span className="yds-cover__credit">{credit}</span> : null}
      </div>
      <div className="yds-cover__bar">
        {media ? <div className="yds-cover__media">{media}</div> : null}
        <div className="yds-cover__text">
          <h1 className="yds-cover__title">{title}</h1>
          {subtitle ? <p className="yds-cover__subtitle">{subtitle}</p> : null}
        </div>
        {actions ? <div className="yds-cover__actions">{actions}</div> : null}
      </div>
    </section>
  );
}
