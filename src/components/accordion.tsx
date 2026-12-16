import { Accordion as RadixAccordion, Collapsible as RadixCollapsible } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "./cn";

const trigger =
  "flex w-full cursor-pointer items-center justify-between py-2 text-left font-semibold hover:underline [&[data-state=open]>span]:rotate-180";
const chevron = <span aria-hidden="true">▾</span>;

export type CollapsibleProps = {
  title: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: ReactNode;
};

export function Collapsible({ title, className, children, ...props }: CollapsibleProps) {
  return (
    <RadixCollapsible.Root className={className} {...props}>
      <RadixCollapsible.Trigger className={trigger}>{title}{chevron}</RadixCollapsible.Trigger>
      <RadixCollapsible.Content className="pb-3">{children}</RadixCollapsible.Content>
    </RadixCollapsible.Root>
  );
}

export type AccordionItem = { value: string; title: ReactNode; content: ReactNode };

export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  return (
    <RadixAccordion.Root type="single" collapsible className={cn("pixel-well m-[3px] bg-well px-3 pt-[3px]", className)}>
      {items.map((item) => (
        <RadixAccordion.Item key={item.value} value={item.value} className="border-b border-line/30 last:border-b-0">
          <RadixAccordion.Header>
            <RadixAccordion.Trigger className={trigger}>{item.title}{chevron}</RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content className="pb-3">{item.content}</RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}
