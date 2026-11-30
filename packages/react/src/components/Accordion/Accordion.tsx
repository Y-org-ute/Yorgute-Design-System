import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { createElement, type ComponentProps, type ReactNode } from "react";
import { ChevronDownIcon } from "../../icons/internal.js";

export type AccordionProps = ComponentProps<typeof BaseAccordion.Root>;
export type AccordionItemProps = Omit<ComponentProps<typeof BaseAccordion.Item>, "title"> & {
  /** O que aparece fechado (a pergunta, o título da seção). */
  title: ReactNode;
  /** Nível do título pro leitor de tela. Padrão: 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  children: ReactNode;
};

const cn = (base: string, className: unknown) => (typeof className === "string" ? `${base} ${className}` : base);

/** Seções que abrem e fecham. `multiple` deixa várias abertas ao mesmo tempo. */
export function Accordion({ className, ...props }: AccordionProps) {
  return <BaseAccordion.Root {...props} className={cn("yds-accordion", className)} />;
}

export function AccordionItem({ title, headingLevel = 3, className, children, ...props }: AccordionItemProps) {
  return (
    <BaseAccordion.Item {...props} className={cn("yds-accordion__item", className)}>
      <BaseAccordion.Header render={createElement(`h${headingLevel}`)} className="yds-accordion__header">
        <BaseAccordion.Trigger className="yds-accordion__trigger">
          <span className="yds-accordion__title">{title}</span>
          <span className="yds-accordion__chevron" aria-hidden="true"><ChevronDownIcon /></span>
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel className="yds-accordion__panel">
        <div className="yds-accordion__content">{children}</div>
      </BaseAccordion.Panel>
    </BaseAccordion.Item>
  );
}
