import type { ComponentProps } from "react";
import { cn } from "./cn";

export type ProgressProps = ComponentProps<"div"> & { value: number; max?: number };

export function Progress({ value, max = 100, className, ...props }: ProgressProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("h-4 w-full border-2 border-line bg-well", className)}
      {...props}
    >
      <div className="h-full bg-lamp" style={{ width: `${percent}%` }} />
    </div>
  );
}
