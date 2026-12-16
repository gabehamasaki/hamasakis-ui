import type { ReactNode } from "react";
import { cn } from "../components/cn";

export type ChatLayoutProps = {
  header?: ReactNode;
  composer: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Casca do chat: cabeçalho, conversa rolável e compositor fixo embaixo. O pai define a altura. */
export function ChatLayout({ header, composer, children, className }: ChatLayoutProps) {
  return (
    <section className={cn("pixel-box m-[3px] flex h-full min-h-0 min-w-0 flex-col bg-window text-text", className)}>
      {header && <header className="flex items-center gap-2 border-b-[3px] border-line bg-bar px-3.5 py-2">{header}</header>}
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      <div className="border-t-[3px] border-line bg-bar p-2.5">{composer}</div>
    </section>
  );
}
