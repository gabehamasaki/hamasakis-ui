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
      className={cn("inline-block border-2 border-line px-1.5 text-xs/5 font-semibold", variants[variant], className)}
      {...props}
    />
  );
}
