import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

const NEAR_BOTTOM_PX = 48;

export type MessageListProps = { children: ReactNode; className?: string };

/** Lista de mensagens que acompanha o fim enquanto o usuário está lá; se ele subir, mostra um atalho para voltar. */
export function MessageList({ children, className }: MessageListProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(true);

  useEffect(() => {
    if (!atBottom || !ref.current) return;
    ref.current.scrollTop = ref.current.scrollHeight;
  }, [children, atBottom]);

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < NEAR_BOTTOM_PX);
  }

  function scrollToBottom() {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" });
  }

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div ref={ref} onScroll={onScroll} role="log" aria-live="polite" aria-label="Mensagens" tabIndex={0} className={cn("flex flex-1 flex-col gap-4 overflow-y-auto p-3.5", className)}>
        {children}
      </div>
      {!atBottom && (
        <Button size="sm" variant="primary" onClick={scrollToBottom} className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
          <PixelIcon name="arrow-down" />
          Ir para o fim
        </Button>
      )}
    </div>
  );
}
