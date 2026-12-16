import { Collapsible } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";
import { Shimmer } from "./shimmer";
import { TaskList, type Task } from "./task-list";

export type PlanProps = {
  title: string;
  description?: string;
  steps: Task[];
  /** Enquanto o plano é gerado: título e descrição brilham. */
  streaming?: boolean;
  defaultOpen?: boolean;
  /** Botões no rodapé, ex.: "Executar plano". */
  actions?: ReactNode;
  className?: string;
};

/** O plano que o agente propõe antes de agir, recolhível. */
export function Plan({ title, description, steps, streaming = false, defaultOpen = true, actions, className }: PlanProps) {
  const done = steps.filter((step) => step.status === "done").length;
  return (
    <Collapsible.Root defaultOpen={defaultOpen} className={cn("pixel-box m-[3px] flex flex-col bg-window", className)}>
      <div className="flex items-start gap-3 border-b-[3px] border-line bg-bar px-3 py-2">
        <div className="flex min-w-0 flex-1 flex-col">
          <Shimmer active={streaming} className="font-display font-semibold">{title}</Shimmer>
          {description && <Shimmer active={streaming} className="text-sm text-soft">{description}</Shimmer>}
        </div>
        <span className="pt-0.5 text-xs whitespace-nowrap text-soft tabular-nums">
          {done}/{steps.length}
        </span>
        <Collapsible.Trigger
          aria-label="Mostrar ou esconder o plano"
          className="cursor-pointer text-soft hover:text-text [&[data-state=open]>svg]:rotate-180"
        >
          <PixelIcon name="chevron-down" />
        </Collapsible.Trigger>
      </div>
      <Collapsible.Content className="px-3 py-3">
        <TaskList items={steps} />
      </Collapsible.Content>
      {actions && <div className="flex justify-end gap-2 border-t-[3px] border-line px-2 py-1.5">{actions}</div>}
    </Collapsible.Root>
  );
}
