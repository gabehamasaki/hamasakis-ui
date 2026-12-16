import type { ReactNode } from "react";
import { cn } from "../components/cn";

export type ChatWelcomeProps = {
  title: string;
  description?: ReactNode;
  /** Normalmente um <Suggestions />. */
  suggestions?: ReactNode;
  className?: string;
};

/** Estado vazio da conversa. */
export function ChatWelcome({ title, description, suggestions, className }: ChatWelcomeProps) {
  return (
    <div className={cn("m-auto flex max-w-xl flex-col items-center gap-3 p-6 text-center", className)}>
      <h2 className="font-display text-2xl/tight font-semibold">{title}</h2>
      {description && <p className="text-soft">{description}</p>}
      {suggestions}
    </div>
  );
}
