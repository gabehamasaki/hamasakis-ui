import { ScrollArea as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export function ScrollArea({ className, children, ...props }: ComponentProps<typeof Radix.Root>) {
  return (
    <Radix.Root className={cn("overflow-hidden", className)} {...props}>
      <Radix.Viewport className="size-full">{children}</Radix.Viewport>
      <Radix.Scrollbar orientation="vertical" className="flex w-3 touch-none border-l-2 border-line bg-well p-0.5 select-none">
        <Radix.Thumb className="relative flex-1 border-2 border-line bg-lamp" />
      </Radix.Scrollbar>
    </Radix.Root>
  );
}
