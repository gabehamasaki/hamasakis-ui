import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

const base =
  "flex-none cursor-pointer font-semibold disabled:cursor-default disabled:opacity-60";

const pixel =
  "pixel-box m-[3px] border-b-[3px] hover:brightness-105 active:border-b-0 active:border-t-[3px] active:border-t-transparent";

const variants = {
  default: `${pixel} border-b-key-shade bg-key text-text`,
  primary: `${pixel} border-b-lamp-shade bg-lamp text-on-lamp`,
  danger: `${pixel} border-b-line bg-danger text-white`,
  ghost: "bg-transparent text-text hover:bg-bar",
};

const sizes = {
  sm: "px-2.5 py-0.5 text-sm",
  md: "px-3.5 py-1.5",
};

export type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Botão quadrado, só com um PixelIcon; exige aria-label. */
  icon?: boolean;
  /** Aplica o estilo ao filho (ex.: um <a>) em vez de renderizar um <button>. */
  asChild?: boolean;
};

export function Button({
  variant = "default",
  size = "md",
  icon,
  asChild,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const shape = icon ? "grid place-items-center p-1.5" : sizes[size];
  const classes = cn(base, variants[variant], shape, className);
  if (asChild) return <Slot.Root className={classes} {...props} />;
  return <button type={type} className={classes} {...props} />;
}
