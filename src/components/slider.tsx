import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Slider({ className, ...props }: Omit<ComponentProps<"input">, "type">) {
  return <input type="range" className={cn("pixel-range", className)} {...props} />;
}
