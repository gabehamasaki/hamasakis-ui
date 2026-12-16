import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Breadcrumb(props: ComponentProps<"nav">) {
  return <nav aria-label="Caminho" {...props} />;
}

export function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
  return <ol className={cn("flex flex-wrap items-center gap-1.5 text-sm", className)} {...props} />;
}

export function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
  return <li className={cn("inline-flex items-center gap-1.5", className)} {...props} />;
}

export function BreadcrumbLink({ className, ...props }: ComponentProps<"a">) {
  return <a className={cn("text-soft underline hover:text-text", className)} {...props} />;
}

export function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
  return <span aria-current="page" className={cn("font-semibold", className)} {...props} />;
}

export function BreadcrumbSeparator() {
  return <li role="presentation" aria-hidden="true" className="text-soft">/</li>;
}
