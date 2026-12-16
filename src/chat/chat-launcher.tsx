import { Popover } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type ChatLauncherProps = {
  title?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  /** O chat em si: normalmente <ChatLayout /> com lista e composer. */
  children: ReactNode;
};

/** Botão fixo no canto da página que abre o chat numa janela flutuante. */
export function ChatLauncher({ title = "Assistente", open, defaultOpen, onOpenChange, className, children }: ChatLauncherProps) {
  return (
    <Popover.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Popover.Trigger
        aria-label={title}
        className="pixel-box fixed right-5 bottom-5 z-40 grid size-14 cursor-pointer place-items-center border-b-[3px] border-b-lamp-shade bg-lamp text-on-lamp hover:brightness-105 active:border-b-0 [&_svg]:size-7"
      >
        <PixelIcon name="message" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side="top"
          align="end"
          sideOffset={12}
          className={cn(
            "pixel-float z-50 m-[3px] flex h-[min(36rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-2rem))] flex-col bg-window",
            className,
          )}
        >
          <header className="flex items-center justify-between border-b-[3px] border-line bg-bar px-3 py-1.5">
            <h2 className="font-display font-semibold">{title}</h2>
            <Popover.Close aria-label="Fechar" className="cursor-pointer text-soft hover:text-text">
              <PixelIcon name="close" />
            </Popover.Close>
          </header>
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
