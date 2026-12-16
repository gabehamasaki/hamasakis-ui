import { HoverCard as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";
import { surface } from "./overlay-styles";

export const HoverCard = Radix.Root;
export const HoverCardTrigger = Radix.Trigger;

export function HoverCardContent({ className, sideOffset = 6, ...props }: ComponentProps<typeof Radix.Content>) {
  return (
    <Radix.Portal>
      <Radix.Content sideOffset={sideOffset} className={cn(surface, "w-64 p-3", className)} {...props} />
    </Radix.Portal>
  );
}
