import { Separator as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Separator({ orientation = "horizontal", className, ...props }: ComponentProps<typeof Radix.Root>) {
  return (
    <Radix.Root
      orientation={orientation}
      className={cn("bg-line", orientation === "horizontal" ? "h-0.5 w-full" : "h-full w-0.5 self-stretch", className)}
      {...props}
    />
  );
}
