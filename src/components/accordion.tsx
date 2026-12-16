import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

/** Sobre <details> nativo: acessível e sem JS. Use `name` para abrir um item por vez. */
export type CollapsibleProps = Omit<ComponentProps<"details">, "title"> & { title: ReactNode };

export function Collapsible({ title, className, children, ...props }: CollapsibleProps) {
  return (
    <details className={cn("group", className)} {...props}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-semibold hover:underline [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="group-open:rotate-180">▾</span>
      </summary>
      <div className="pb-3">{children}</div>
    </details>
  );
}

export type AccordionItem = { value: string; title: ReactNode; content: ReactNode };

export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const group = "accordion";
  return (
    <div className={cn("border-2 border-line bg-well px-3", className)}>
      {items.map((item) => (
        <Collapsible key={item.value} name={group} title={item.title} className="border-b border-line/30 last:border-b-0">
          {item.content}
        </Collapsible>
      ))}
    </div>
  );
}
