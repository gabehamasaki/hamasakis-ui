import type { ComponentProps } from "react";
import { cn } from "./cn";

const base =
  "pixel-box m-[3px] flex-none cursor-pointer border-b-[3px] px-3.5 py-1.5 font-semibold hover:brightness-105 active:border-b-0 active:border-t-[3px] active:border-t-transparent disabled:cursor-default disabled:opacity-60";

const variants = {
  default: "border-b-key-shade bg-key text-text",
  primary: "border-b-lamp-shade bg-lamp text-on-lamp",
};

export type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
};

export function Button({ variant = "default", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(base, variants[variant], className)} {...props} />;
}
