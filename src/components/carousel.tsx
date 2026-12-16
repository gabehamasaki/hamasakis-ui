import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "./button";
import { cn } from "./cn";

const basis = {
  1: "basis-full",
  2: "basis-full md:basis-1/2",
  3: "basis-full sm:basis-1/2 lg:basis-1/3",
};

export type CarouselProps = {
  children: ReactNode[];
  className?: string;
  slidesPerView?: keyof typeof basis;
  /** Intervalo em ms entre slides; false desliga. Pausa no hover/foco e com prefers-reduced-motion. */
  autoplay?: number | false;
  /** Bolinhas para pular direto a um slide. */
  dots?: boolean;
  /** Contorno em volta dos slides; desligue quando cada slide já tem o seu (ex.: Card). */
  framed?: boolean;
};

export function Carousel({
  children,
  className,
  slidesPerView = 1,
  autoplay = false,
  dots = false,
  framed = true,
}: CarouselProps) {
  const count = children.length;
  const [viewport, api] = useEmblaCarousel({ loop: autoplay !== false && count > 1, align: "start" });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || autoplay === false || paused || reducedMotion || count <= 1) return;
    const timer = window.setInterval(() => api.scrollNext(), autoplay);
    return () => window.clearInterval(timer);
  }, [api, autoplay, paused, reducedMotion, count]);

  return (
    <div
      className={cn("flex flex-col gap-2", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div ref={viewport} className={cn("overflow-hidden", framed && "pixel-box m-[3px]")}>
        <div className="-ml-4 flex">
          {children.map((child, index) => (
            <div key={index} className={cn("min-w-0 shrink-0 grow-0 pl-4", basis[slidesPerView])}>
              {child}
            </div>
          ))}
        </div>
      </div>
      {count > 1 && (
        <div className={cn("flex items-center gap-2", dots ? "justify-center" : "justify-end")}>
          <Button size="sm" aria-label="Anterior" onClick={() => api?.scrollPrev()}>◂</Button>
          {dots && (
            <div className="flex gap-1">
              {children.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Slide ${index + 1}`}
                  aria-current={index === selected}
                  onClick={() => api?.scrollTo(index)}
                  className={cn("pixel-box m-[3px] size-2.5 cursor-pointer", index === selected ? "bg-lamp" : "bg-well hover:bg-bar")}
                />
              ))}
            </div>
          )}
          <Button size="sm" aria-label="Próximo" onClick={() => api?.scrollNext()}>▸</Button>
        </div>
      )}
    </div>
  );
}

/** Sistema pedindo menos movimento, ou o app com data-motion="reduce" (ou "full", para ignorar o sistema) no <html>. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const update = () => {
      const choice = root.dataset.motion;
      setReduced(choice === "reduce" || (choice !== "full" && media.matches));
    };
    update();
    media.addEventListener("change", update);
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["data-motion"] });
    return () => {
      media.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);
  return reduced;
}
