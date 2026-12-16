import type { ReactNode } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";

export type MessageRole = "user" | "assistant" | "system" | "error";

const bodies: Record<Exclude<MessageRole, "system">, string> = {
  user: "bg-lamp text-on-lamp whitespace-pre-wrap",
  assistant: "bg-well text-text",
  error: "bg-well text-danger-text [--pixel-line:var(--danger)]",
};

export type MessageProps = {
  role?: MessageRole;
  author?: string;
  /** Normalmente um <Avatar />. */
  avatar?: ReactNode;
  time?: string;
  /** Normalmente um <MessageActions />. */
  actions?: ReactNode;
  /** Só para role="error": mostra o botão "Tentar de novo". */
  onRetry?: () => void;
  className?: string;
  children: ReactNode;
};

/** Uma mensagem da conversa. O conteúdo é livre: texto, Markdown já renderizado, CodeBlock, ToolCall... */
export function Message({ role = "assistant", author, avatar, time, actions, onRetry, className, children }: MessageProps) {
  if (role === "system") {
    return (
      <div role="note" className={cn("self-center px-2 text-center text-sm text-soft", className)}>
        {children}
      </div>
    );
  }

  const mine = role === "user";
  return (
    <article className={cn("flex max-w-[min(92%,72ch)] gap-2", mine ? "flex-row-reverse self-end" : "self-start", className)}>
      {avatar}
      <div className={cn("flex min-w-0 flex-col gap-1", mine && "items-end")}>
        {(author || time) && (
          <div className="flex items-baseline gap-2 px-[3px] text-sm">
            {author && <span className="font-semibold">{author}</span>}
            {time && <time className="text-xs text-soft">{time}</time>}
          </div>
        )}
        <div className={cn("pixel-box m-[3px] flex flex-col gap-2 px-3.5 py-2.5 wrap-anywhere", bodies[role])}>
          {children}
          {role === "error" && onRetry && (
            <div>
              <Button size="sm" onClick={onRetry}>Tentar de novo</Button>
            </div>
          )}
        </div>
        {actions}
      </div>
    </article>
  );
}
