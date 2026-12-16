import type { ComponentProps } from "react";
import { cn } from "./cn";

const variants = {
  default: "bg-bar text-text",
  lamp: "bg-lamp text-on-lamp",
  danger: "bg-danger text-white",
};

export type BadgeProps = ComponentProps<"span"> & { variant?: keyof typeof variants };

export function Badge({ variant = "default", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn("pixel-raised mx-[3px] inline-block px-1.5 pb-px text-xs/5 font-semibold", variants[variant], className)}
      {...props}
    />
  );
}
