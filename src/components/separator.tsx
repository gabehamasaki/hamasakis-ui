import type { ComponentProps } from "react";
import { cn } from "./cn";

export type SeparatorProps = ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" };

export function Separator({ orientation = "horizontal", className, ...props }: SeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn("bg-line", orientation === "horizontal" ? "h-0.5 w-full" : "h-full w-0.5 self-stretch", className)}
      {...props}
    />
  );
}
