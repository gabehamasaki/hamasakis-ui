import type { ComponentProps } from "react";
import { cn } from "./cn";

export type WindowProps = ComponentProps<"section"> & {
  title?: string;
};

export function Window({ title, className, children, ...props }: WindowProps) {
  return (
    <section className={cn("window", className)} {...props}>
      {title && <h2 className="window-title">{title}</h2>}
      {children}
    </section>
  );
}
