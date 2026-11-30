import { createElement, type HTMLAttributes, type ReactNode } from "react";

export type CardProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  /** Título do card. Com `href`, o card inteiro vira link por ele. */
  title?: ReactNode;
  /** Nível do título (padrão 3). Siga a ordem da página. */
  headingLevel?: 2 | 3 | 4;
  /** Linha pequena acima do título (categoria, data). */
  eyebrow?: ReactNode;
  /** Imagem ou capa no topo. */
  media?: ReactNode;
  /** Ações ou metadados no rodapé. Botões aqui continuam clicáveis mesmo com `href`. */
  footer?: ReactNode;
  /** O card inteiro leva pra cá. O link é o título, então o leitor de tela lê só o título, não o card todo. */
  href?: string;
  /** `default` com borda · `highlight` com fundo de destaque · `flat` sem borda. */
  tone?: "default" | "highlight" | "flat";
  /** Elemento da caixa. Padrão: article. */
  as?: "article" | "section" | "div" | "li";
  children?: ReactNode;
};

/** Caixa que agrupa um assunto: post, espaço, pessoa, aviso. Antes: DSBox, ContentCard. */
export function Card({ title, headingLevel = 3, eyebrow, media, footer, href, tone = "default", as = "article", className, children, ...rest }: CardProps) {
  const heading = title
    ? createElement(`h${headingLevel}`, { className: "yds-card__title" }, href ? <a className="yds-card__link" href={href}>{title}</a> : title)
    : null;
  return createElement(
    as,
    { ...rest, className: ["yds-card", `yds-card--${tone}`, href && "yds-card--interactive", className].filter(Boolean).join(" ") },
    media ? <div className="yds-card__media">{media}</div> : null,
    <div className="yds-card__body">
      {eyebrow ? <p className="yds-card__eyebrow">{eyebrow}</p> : null}
      {heading}
      {children ? <div className="yds-card__content">{children}</div> : null}
    </div>,
    footer ? <div className="yds-card__footer">{footer}</div> : null,
  );
}
