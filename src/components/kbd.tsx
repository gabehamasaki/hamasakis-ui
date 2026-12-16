import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn("inline-block border-2 border-b-4 border-line bg-key px-1.5 font-mono text-xs/5", className)}
      {...props}
    />
  );
}
