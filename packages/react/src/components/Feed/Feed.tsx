import { Children, createContext, isValidElement, useContext, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { Button } from "../Button/Button.js";

type FeedContext = { size: number };
const Ctx = createContext<FeedContext>({ size: -1 });

export type FeedProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** Nome do feed pro leitor de tela ("Recados do Surf BH"). */
  label: string;
  /** Os posts: cada um é um FeedItem. */
  children: ReactNode;
  /** Ainda tem mais? Mostra o botão "Carregar mais". */
  hasMore?: boolean;
  /** Carregando a próxima leva (anuncia aria-busy e trava o botão). */
  loading?: boolean;
  onLoadMore?: () => void;
  /** Total conhecido de posts. Sem isso, o leitor de tela ouve "post 3" sem "de 40". */
  total?: number;
};

/**
 * Lista de posts no padrão `feed` da W3C: Page Down e Page Up pulam de um post pro outro,
 * e "Carregar mais" é um botão (sem rolagem infinita que prende quem usa teclado e esconde o rodapé).
 */
export function Feed({ label, children, hasMore = false, loading = false, onLoadMore, total, className, ...rest }: FeedProps) {
  const { messages } = useYds();
  const box = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children).filter(isValidElement);
  const size = total ?? (hasMore ? -1 : items.length);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "PageDown" && e.key !== "PageUp") return;
    const articles = Array.from(box.current?.querySelectorAll<HTMLElement>(":scope > .yds-feed__list > article") ?? []);
    const current = (e.target as HTMLElement).closest("article");
    const i = current ? articles.indexOf(current as HTMLElement) : -1;
    const next = articles[e.key === "PageDown" ? i + 1 : i - 1];
    if (next) { e.preventDefault(); next.focus(); }
  };
  return (
    <Ctx.Provider value={{ size }}>
      <div {...rest} ref={box} className={["yds-feed", className].filter(Boolean).join(" ")} onKeyDown={onKeyDown}>
        <div role="feed" aria-label={label} aria-busy={loading || undefined} className="yds-feed__list">
          {items}
        </div>
        {hasMore ? (
          <div className="yds-feed__more">
            <Button variant="neutral" loading={loading} onClick={onLoadMore}>{messages.loadMore}</Button>
          </div>
        ) : items.length ? (
          <p className="yds-feed__end">{messages.feedEnd}</p>
        ) : null}
      </div>
    </Ctx.Provider>
  );
}

export type FeedItemProps = HTMLAttributes<HTMLElement> & {
  /** Posição no feed (começa em 1). */
  index: number;
  /** Id do elemento que dá nome ao post (o nome de quem postou). */
  labelledBy?: string;
  /** Id do elemento com o texto do post. */
  describedBy?: string;
  children: ReactNode;
};

/** Um post do Feed: um <article> focável com posição e tamanho do feed pro leitor de tela. */
export function FeedItem({ index, labelledBy, describedBy, className, children, ...rest }: FeedItemProps) {
  const { size } = useContext(Ctx);
  return (
    <article {...rest} tabIndex={0} aria-posinset={index} aria-setsize={size} aria-labelledby={labelledBy} aria-describedby={describedBy} className={["yds-feed__item", className].filter(Boolean).join(" ")}>
      {children}
    </article>
  );
}
