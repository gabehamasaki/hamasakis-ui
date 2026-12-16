import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn("pixel-raised mx-[3px] inline-block bg-key px-1.5 pb-px font-mono text-xs/5", className)}
      {...props}
    />
  );
}
