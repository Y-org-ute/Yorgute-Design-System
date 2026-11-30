import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps, ReactNode } from "react";

export type TabsProps = ComponentProps<typeof BaseTabs.Root>;
export type TabListProps = ComponentProps<typeof BaseTabs.List> & { children: ReactNode };
export type TabProps = ComponentProps<typeof BaseTabs.Tab>;
export type TabPanelProps = ComponentProps<typeof BaseTabs.Panel>;

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
const cn = (base: string, className: unknown) => (typeof className === "string" ? cx(base, className) : base);

/** Abas: setas do teclado andam entre elas; Enter ou Espaço ativam. Base UI por baixo. */
export function Tabs({ className, ...props }: TabsProps) {
  return <BaseTabs.Root {...props} className={cn("yds-tabs", className)} />;
}

/** A fileira de abas. Dê um aria-label se não houver um título visível acima. */
export function TabList({ className, children, ...props }: TabListProps) {
  return (
    <BaseTabs.List {...props} className={cn("yds-tabs__list", className)}>
      {children}
      <BaseTabs.Indicator className="yds-tabs__indicator" />
    </BaseTabs.List>
  );
}

export function Tab({ className, ...props }: TabProps) {
  return <BaseTabs.Tab {...props} className={cn("yds-tabs__tab", className)} />;
}

export function TabPanel({ className, ...props }: TabPanelProps) {
  return <BaseTabs.Panel {...props} className={cn("yds-tabs__panel", className)} />;
}
