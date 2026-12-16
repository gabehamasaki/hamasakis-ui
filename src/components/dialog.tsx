import { Dialog as Radix } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "./cn";

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Extra classes for the content, such as a width or an accent frame. */
  className?: string;
  children: ReactNode;
};

export function Dialog({ open, onClose, title, className, children }: DialogProps) {
  return (
    <Radix.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Radix.Portal>
        <Radix.Overlay className="fixed inset-0 z-40 bg-black/50" />
        <Radix.Content
          aria-describedby={undefined}
          className={cn(
            "pixel-float fixed top-1/2 left-1/2 z-50 flex max-h-[90vh] w-[min(32rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 overflow-y-auto bg-window px-3.5 pb-3.5 text-text",
            className,
          )}
        >
          <Radix.Title className="sticky top-0 z-1 -mx-3.5 border-b-[3px] border-line bg-bar px-3.5 py-2 font-display text-xl/tight font-semibold">
            {title}
          </Radix.Title>
          {children}
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  );
}
