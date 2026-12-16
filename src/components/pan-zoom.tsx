import { type KeyboardEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "./button";
import { cn } from "./cn";

const LOWEST_ZOOM = 0.25;
const HIGHEST_ZOOM = 4;
const ZOOM_STEP = 1.25;
/** Uma volta da roda com Ctrl vale `deltaY` vezes isto, em potências de e. */
const WHEEL_ZOOM_SPEED = 0.003;
/** Menos que isto é um clique, não o começo de um arraste. */
const DRAG_THRESHOLD = 4;
const KEY_PAN = 40;

export type ZoomControlsProps = {
  label: string;
  zoom: number;
  /** O zoom é o de "ajustar", não um que a pessoa escolheu. */
  isFitted: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
  /** Quando a área tem outros limites que os do `PanZoom`, ex.: um mínimo de 200%. Padrão: 25% a 400%. */
  canZoomIn?: boolean;
  canZoomOut?: boolean;
  className?: string;
};

export function ZoomControls({ label, zoom, isFitted, onZoomIn, onZoomOut, onFit, canZoomIn = zoom < HIGHEST_ZOOM, canZoomOut = zoom > LOWEST_ZOOM, className }: ZoomControlsProps) {
  return (
    <div role="group" aria-label={label} className={cn("flex", className)}>
      <Button aria-label="Afastar (Ctrl -)" title="Afastar (Ctrl -)" disabled={!canZoomOut} onClick={onZoomOut}>−</Button>
      <Button aria-label="Ajustar à tela (Ctrl 0)" title="Ajustar à tela (Ctrl 0)" disabled={isFitted} onClick={onFit}>
        {Math.round(zoom * 100)}%
      </Button>
      <Button aria-label="Aproximar (Ctrl +)" title="Aproximar (Ctrl +)" disabled={!canZoomIn} onClick={onZoomIn}>+</Button>
    </div>
  );
}

export type PanZoomProps = {
  /** Nome da área, lido por leitores de tela. */
  label: string;
  /** O zoom de "ajustar". Padrão: 1. */
  fitZoom?: number;
  /** Mostra a dica "Arraste para mover · Ctrl + roda para zoom". */
  hint?: boolean;
  className?: string;
  children: ReactNode;
};

type Point = { x: number; y: number };

/**
 * Uma área sem bordas: arraste para mover, Ctrl + roda (ou pinça) para dar zoom, Ctrl +/−/0 e setas
 * com o foco nela. A posição é aplicada direto no elemento, para o arraste não renderizar a cada pixel.
 */
export function PanZoom({ label, fitZoom = 1, hint = true, className, children }: PanZoomProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const pan = useRef<Point>({ x: 0, y: 0 });
  const zoomRef = useRef(fitZoom);
  const drag = useRef<{ start: Point; from: Point; active: boolean } | null>(null);
  const [zoom, setZoom] = useState(fitZoom);

  function place(nextPan: Point, nextZoom = zoomRef.current) {
    pan.current = nextPan;
    zoomRef.current = nextZoom;
    content.current?.style.setProperty("transform", `translate(${nextPan.x}px, ${nextPan.y}px) scale(${nextZoom})`);
  }

  function zoomTo(next: number, at?: Point) {
    const view = viewport.current;
    const target = Math.min(HIGHEST_ZOOM, Math.max(LOWEST_ZOOM, next));
    if (!view || target === zoomRef.current) return;
    const spot = at ?? { x: view.clientWidth / 2, y: view.clientHeight / 2 };
    const ratio = target / zoomRef.current;
    place({ x: spot.x - (spot.x - pan.current.x) * ratio, y: spot.y - (spot.y - pan.current.y) * ratio }, target);
    setZoom(target);
  }

  function fit() {
    place({ x: 0, y: 0 }, fitZoom);
    setZoom(fitZoom);
  }

  useEffect(() => {
    const view = viewport.current;
    if (!view) return;
    // O React escuta a roda sem poder cancelá-la, e a página também daria zoom.
    function onWheel(event: WheelEvent) {
      if (!view) return;
      event.preventDefault();
      if (event.ctrlKey || event.metaKey) {
        const box = view.getBoundingClientRect();
        zoomTo(zoomRef.current * Math.exp(-event.deltaY * WHEEL_ZOOM_SPEED), { x: event.clientX - box.left, y: event.clientY - box.top });
        return;
      }
      place({ x: pan.current.x - event.deltaX, y: pan.current.y - event.deltaY });
    }
    view.addEventListener("wheel", onWheel, { passive: false });
    return () => view.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const arrows: Record<string, Point> = {
      ArrowLeft: { x: KEY_PAN, y: 0 },
      ArrowRight: { x: -KEY_PAN, y: 0 },
      ArrowUp: { x: 0, y: KEY_PAN },
      ArrowDown: { x: 0, y: -KEY_PAN },
    };
    const arrow = arrows[event.key];
    if (arrow && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      return place({ x: pan.current.x + arrow.x, y: pan.current.y + arrow.y });
    }
    if (!event.ctrlKey && !event.metaKey) return;
    const steps: Record<string, () => void> = {
      "0": fit,
      "=": () => zoomTo(zoomRef.current * ZOOM_STEP),
      "+": () => zoomTo(zoomRef.current * ZOOM_STEP),
      "-": () => zoomTo(zoomRef.current / ZOOM_STEP),
    };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    step();
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    drag.current = { start: { x: event.clientX, y: event.clientY }, from: pan.current, active: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const started = drag.current;
    if (!started) return;
    const dx = event.clientX - started.start.x;
    const dy = event.clientY - started.start.y;
    if (!started.active && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    if (!started.active) {
      started.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    }
    place({ x: started.from.x + dx, y: started.from.y + dy });
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.active) delete event.currentTarget.dataset.dragging;
    drag.current = null;
  }

  return (
    <div className={cn("pixel-box relative m-[3px] h-full min-h-48 overflow-hidden bg-well", className)}>
      <ZoomControls
        label={`Zoom: ${label}`}
        zoom={zoom}
        isFitted={zoom === fitZoom}
        onZoomIn={() => zoomTo(zoomRef.current * ZOOM_STEP)}
        onZoomOut={() => zoomTo(zoomRef.current / ZOOM_STEP)}
        onFit={fit}
        className="absolute top-2 right-2 z-10"
      />
      <div
        ref={viewport}
        role="group"
        aria-label={label}
        tabIndex={0}
        className="size-full cursor-grab touch-none outline-offset-[-3px] data-[dragging=true]:cursor-grabbing"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={content} className="flex size-full origin-top-left items-center justify-center" style={{ transform: `scale(${fitZoom})` }}>
          {children}
        </div>
      </div>
      {hint && <p className="pointer-events-none absolute bottom-1 left-2 text-xs text-soft">Arraste para mover · Ctrl + roda para zoom</p>}
    </div>
  );
}
