import useEmblaCarousel from "embla-carousel-react";
import type { ReactNode } from "react";
import { Button } from "./button";
import { cn } from "./cn";

export type CarouselProps = { children: ReactNode[]; className?: string };

export function Carousel({ children, className }: CarouselProps) {
  const [viewport, api] = useEmblaCarousel({ loop: false });
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div ref={viewport} className="overflow-hidden border-2 border-line">
        <div className="flex">
          {children.map((child, index) => (
            <div key={index} className="min-w-0 flex-[0_0_100%]">{child}</div>
          ))}
        </div>
      </div>
      <div className="flex justify-end">
        <Button size="sm" aria-label="Anterior" onClick={() => api?.scrollPrev()}>◂</Button>
        <Button size="sm" aria-label="Próximo" onClick={() => api?.scrollNext()}>▸</Button>
      </div>
    </div>
  );
}
