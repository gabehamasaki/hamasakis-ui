import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Pagination(props: ComponentProps<"nav">) {
  return <nav aria-label="Paginação" {...props} />;
}

export function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={cn("flex items-center gap-1", className)} {...props} />;
}

export function PaginationItem(props: ComponentProps<"li">) {
  return <li {...props} />;
}

export type PaginationLinkProps = ComponentProps<"a"> & { active?: boolean };

export function PaginationLink({ active, className, ...props }: PaginationLinkProps) {
  return (
    <a
      aria-current={active ? "page" : undefined}
      className={cn(
        "grid min-w-8 cursor-pointer place-items-center border-2 border-transparent px-2 py-1 hover:bg-bar",
        active && "border-line bg-lamp font-bold text-on-lamp hover:bg-lamp",
        className,
      )}
      {...props}
    />
  );
}
