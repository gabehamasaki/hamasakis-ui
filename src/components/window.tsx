import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export type WindowProps = Omit<ComponentProps<"section">, "title"> & {
  title?: ReactNode;
};

export function Window({ title, className, children, ...props }: WindowProps) {
  return (
    <section
      className={cn("pixel-box m-[3px] flex flex-col gap-3 overflow-y-auto bg-window px-3.5 pb-3.5", !title && "pt-3.5", className)}
      {...props}
    >
      {title && (
        <h2 className="sticky top-0 z-1 -mx-3.5 border-b-[3px] border-line bg-bar px-3.5 py-2 font-display text-xl/tight font-semibold wrap-anywhere">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
