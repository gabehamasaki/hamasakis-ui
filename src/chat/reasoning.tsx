import { Collapsible } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../components/cn";
import { TypingIndicator } from "./typing-indicator";

export type ReasoningProps = {
  /** Ex.: "12s". Sem ele, mostra só "Raciocínio". */
  duration?: string;
  /** Enquanto pensa: mostra "Pensando" com o indicador. */
  streaming?: boolean;
  defaultOpen?: boolean;
  className?: string;
  children: ReactNode;
};

/** O raciocínio do modelo, recolhido por padrão. */
export function Reasoning({ duration, streaming, defaultOpen = false, className, children }: ReasoningProps) {
  const label = streaming ? "Pensando" : duration ? `Pensou por ${duration}` : "Raciocínio";
  return (
    <Collapsible.Root defaultOpen={defaultOpen} className={cn("flex flex-col gap-1.5", className)}>
      <Collapsible.Trigger className="flex cursor-pointer items-center gap-2 self-start text-sm font-semibold text-soft hover:text-text [&[data-state=open]>.chevron]:rotate-180">
        {label}
        {streaming && <TypingIndicator className="scale-75" />}
        <span aria-hidden="true" className="chevron">▾</span>
      </Collapsible.Trigger>
      <Collapsible.Content className="border-l-[3px] border-line pl-3 text-sm text-soft whitespace-pre-wrap">{children}</Collapsible.Content>
    </Collapsible.Root>
  );
}
