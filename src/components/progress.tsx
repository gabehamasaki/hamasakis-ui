import { Progress as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Progress({ value, max = 100, className, ...props }: ComponentProps<typeof Radix.Root>) {
  const percent = Math.min(100, Math.max(0, ((value ?? 0) / max) * 100));
  return (
    <Radix.Root value={value} max={max} aria-label="Progresso" className={cn("pixel-well m-[3px] h-4 overflow-hidden bg-well", className)} {...props}>
      <Radix.Indicator className="h-full bg-lamp" style={{ width: `${percent}%` }} />
    </Radix.Root>
  );
}
