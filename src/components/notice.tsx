import type { ComponentProps } from "react";
import { cn } from "./cn";

const variants = {
  info: "border-l-lamp-shade text-text",
  error: "border-l-danger text-danger-text",
};

export type NoticeProps = ComponentProps<"div"> & {
  variant?: keyof typeof variants;
  title?: string;
};

export function Notice({ variant = "info", title, className, children, ...props }: NoticeProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn("border-l-4 bg-well px-2.5 py-2", variants[variant], className)}
      {...props}
    >
      {title && <p className="font-semibold">{title}</p>}
      {children}
    </div>
  );
}
