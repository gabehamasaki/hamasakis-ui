import { Dialog as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export const Sheet = Radix.Root;
export const SheetTrigger = Radix.Trigger;
export const SheetClose = Radix.Close;

const sides = {
  right: "right-0 top-0 h-full w-[min(24rem,100vw)] border-l-[3px]",
  left: "left-0 top-0 h-full w-[min(24rem,100vw)] border-r-[3px]",
  top: "left-0 top-0 w-full border-b-[3px]",
  bottom: "bottom-0 left-0 w-full border-t-[3px]",
};

export type SheetContentProps = ComponentProps<typeof Radix.Content> & {
  side?: keyof typeof sides;
  title: string;
};

export function SheetContent({ side = "right", title, className, children, ...props }: SheetContentProps) {
  return (
    <Radix.Portal>
      <Radix.Overlay className="fixed inset-0 z-40 bg-black/50" />
      <Radix.Content
        aria-describedby={undefined}
        className={cn("fixed z-50 flex flex-col gap-3 border-line bg-window p-4 text-text", sides[side], className)}
        {...props}
      >
        <Radix.Title className="font-display text-xl/tight font-semibold">{title}</Radix.Title>
        {children}
      </Radix.Content>
    </Radix.Portal>
  );
}
