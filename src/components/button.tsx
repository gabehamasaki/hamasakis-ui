import type { ComponentProps } from "react";
import { cn } from "./cn";

export type ButtonProps = ComponentProps<"button"> & {
  variant?: "default" | "primary";
};

export function Button({ variant = "default", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn("button", variant === "primary" && "primary", className)} {...props} />;
}
