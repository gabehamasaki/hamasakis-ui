import { cn } from "../components/cn";

/** Três pixels piscando em sequência: o assistente está escrevendo. */
export function TypingIndicator({ className }: { className?: string }) {
  return (
    <span role="status" aria-label="Escrevendo" className={cn("inline-flex items-center gap-1 py-1", className)}>
      {[0, 333, 666].map((delay) => (
        <span
          key={delay}
          className="size-2 bg-current animate-pixel-blink motion-reduce:animate-none"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  );
}

/** Cursor de bloco no fim do texto enquanto a resposta chega. */
export function StreamingCursor({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-lamp animate-pixel-blink motion-reduce:animate-none", className)} />;
}
