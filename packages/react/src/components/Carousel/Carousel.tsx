import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useYds } from "../../provider/YdsProvider.js";
import { ChevronLeftIcon, ChevronRightIcon } from "../../icons/internal.js";

export type CarouselProps = {
  /** Do que é o carrossel, pro leitor de tela: "Fotos do encontro". */
  label: string;
  /** Cada filho vira um slide. */
  children: ReactNode;
  /** Quantos slides cabem por vez (largura). Padrão: 1. No celular, sempre mostra um pedaço do próximo. */
  perView?: number;
  className?: string;
};

/**
 * Fila de slides que rola de lado: arraste, rolagem de trackpad, as setas ou as bolinhas. Sem autoplay de propósito
 * (movimento sozinho atrapalha quem lê devagar). Cada slide se anuncia como "2 de 5".
 */
export function Carousel({ label, children, perView = 1, className }: CarouselProps) {
  const { messages } = useYds();
  const track = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const [edge, setEdge] = useState({ start: true, end: slides.length <= perView });
  const [active, setActive] = useState(0);
  // Quantas paradas a fila tem: com 2 por vez e 4 slides, são 3 (1-2, 2-3, 3-4).
  const stops = Math.max(1, slides.length - Math.floor(perView) + 1);
  const stepOf = (el: HTMLDivElement) => {
    const slide = el.querySelector<HTMLElement>(".yds-carousel__slide");
    return slide ? slide.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
  };
  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const left = Math.abs(el.scrollLeft);
    setEdge({ start: left < 4, end: left > max - 4 });
    setActive(left > max - 4 ? stops - 1 : Math.round(left / stepOf(el)));
  }, [stops]);
  useEffect(() => { update(); }, [update, slides.length]);
  const behavior = (): ScrollBehavior => (typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * stepOf(el), behavior: behavior() });
  };
  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollTo({ left: (rtl ? -1 : 1) * i * stepOf(el), behavior: behavior() });
  };
  return (
    <section aria-roledescription={messages.carousel} aria-label={label} className={["yds-carousel", className].filter(Boolean).join(" ")} style={{ ["--yds-carousel-per-view" as string]: perView }}>
      <div ref={track} className="yds-carousel__track" onScroll={update} tabIndex={0}>
        {slides.map((child, i) => (
          <div key={i} role="group" aria-roledescription="slide" aria-label={messages.slide(i + 1, slides.length)} className="yds-carousel__slide">{child}</div>
        ))}
      </div>
      {slides.length > perView ? (
        <div className="yds-carousel__controls">
          <div className="yds-carousel__dots">
            {Array.from({ length: stops }, (_, i) => (
              <button key={i} type="button" className="yds-carousel__dot" aria-label={messages.goToSlide(i + 1)} aria-current={i === active ? "true" : undefined} onClick={() => goTo(i)} />
            ))}
          </div>
          <button type="button" className="yds-carousel__button" aria-label={messages.previousSlide} onClick={() => go(-1)} disabled={edge.start}><ChevronLeftIcon /></button>
          <button type="button" className="yds-carousel__button" aria-label={messages.nextSlide} onClick={() => go(1)} disabled={edge.end}><ChevronRightIcon /></button>
        </div>
      ) : null}
    </section>
  );
}
