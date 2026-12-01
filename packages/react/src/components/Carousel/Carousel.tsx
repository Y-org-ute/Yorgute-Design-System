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
 * Fila de slides que rola de lado: arraste, rolagem de trackpad ou os botões. Sem autoplay de propósito
 * (movimento sozinho atrapalha quem lê devagar). Cada slide se anuncia como "2 de 5".
 */
export function Carousel({ label, children, perView = 1, className }: CarouselProps) {
  const { messages } = useYds();
  const track = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const [edge, setEdge] = useState({ start: true, end: slides.length <= perView });
  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: Math.abs(el.scrollLeft) < 4, end: Math.abs(el.scrollLeft) > max - 4 });
  }, []);
  useEffect(() => { update(); }, [update, slides.length]);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const slide = el.querySelector<HTMLElement>(".yds-carousel__slide");
    const step = slide ? slide.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
    const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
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
          <button type="button" className="yds-carousel__button" aria-label={messages.previousSlide} onClick={() => go(-1)} disabled={edge.start}><ChevronLeftIcon /></button>
          <button type="button" className="yds-carousel__button" aria-label={messages.nextSlide} onClick={() => go(1)} disabled={edge.end}><ChevronRightIcon /></button>
        </div>
      ) : null}
    </section>
  );
}
