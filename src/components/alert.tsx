import type { ComponentProps } from "react";
import { cn } from "./cn";

const variants = {
  default: "border-l-lamp-shade text-text",
  destructive: "border-l-danger text-danger-text",
};

export type AlertProps = ComponentProps<"div"> & { variant?: keyof typeof variants };

export function Alert({ variant = "default", className, ...props }: AlertProps) {
  return (
    <div
      role={variant === "destructive" ? "alert" : "status"}
      className={cn("flex flex-col gap-0.5 border-l-4 bg-well px-2.5 py-2", variants[variant], className)}
      {...props}
    />
  );
}

export function AlertTitle({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("font-semibold", className)} {...props} />;
}

export function AlertDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-sm", className)} {...props} />;
}
