import { createElement, type HTMLAttributes, type ReactNode } from "react";

export type NotebookItem = {
  id: string;
  label: ReactNode;
  /** Ícone (recomendado: Phosphor). Decorativo. */
  icon?: ReactNode;
  /** Linha em destaque (negrito). */
  highlight?: boolean;
};

export type NotebookProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  title: ReactNode;
  /** Nível do título. Padrão: h2. */
  headingLevel?: 1 | 2 | 3;
  /** Linha abaixo do título ("membro desde 2026"). */
  subtitle?: ReactNode;
  /** Ação no canto (Editar). */
  action?: ReactNode;
  /** Os fatos do caderno: "Mora em BH", "Gosta de surf". */
  items: NotebookItem[];
  /** Foto colada na página, como num caderno. */
  photo?: { src: string; alt: string };
  /** Legenda embaixo da foto. */
  photoCaption?: ReactNode;
};

/**
 * O caderninho do Yorgute: fatos do perfil escritos numa página pautada, com a lombada colorida
 * e uma foto colada. Os itens são uma lista de verdade (o leitor de tela diz quantos são).
 */
export function Notebook({ title, headingLevel = 2, subtitle, action, items, photo, photoCaption, className, ...rest }: NotebookProps) {
  return (
    <section {...rest} className={["yds-notebook", className].filter(Boolean).join(" ")}>
      <span className="yds-notebook__spine" aria-hidden="true" />
      <div className="yds-notebook__head">
        <div className="yds-notebook__titles">
          {createElement(`h${headingLevel}`, { className: "yds-notebook__title" }, title)}
          {subtitle ? <p className="yds-notebook__subtitle">{subtitle}</p> : null}
        </div>
        {action ? <div className="yds-notebook__action">{action}</div> : null}
      </div>
      <div className="yds-notebook__page">
        <ul className="yds-notebook__items">
          {items.map((it) => (
            <li key={it.id} className={["yds-notebook__item", it.highlight && "yds-notebook__item--highlight"].filter(Boolean).join(" ")}>
              {it.icon ? <span className="yds-notebook__icon" aria-hidden="true">{it.icon}</span> : null}
              <span className="yds-notebook__label">{it.label}</span>
            </li>
          ))}
        </ul>
        {photo ? (
          <figure className="yds-notebook__photo">
            <img src={photo.src} alt={photo.alt} />
            {photoCaption ? <figcaption>{photoCaption}</figcaption> : null}
          </figure>
        ) : null}
      </div>
    </section>
  );
}
