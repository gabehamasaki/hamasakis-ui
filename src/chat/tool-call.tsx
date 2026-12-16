import { Collapsible } from "radix-ui";
import { Badge } from "../components/badge";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";
import { TypingIndicator } from "./typing-indicator";

export type ToolCallStatus = "running" | "done" | "error";

const statusLabel: Record<ToolCallStatus, string> = { running: "rodando", done: "pronto", error: "erro" };
const statusBadge = { running: "default", done: "lamp", error: "danger" } as const;

export type ToolCallProps = {
  name: string;
  status: ToolCallStatus;
  /** Argumentos da chamada, já formatados (ex.: JSON.stringify(args, null, 2)). */
  input?: string;
  output?: string;
  defaultOpen?: boolean;
  className?: string;
};

/** Uma chamada de ferramenta do agente, com entrada e saída recolhíveis. */
export function ToolCall({ name, status, input, output, defaultOpen = false, className }: ToolCallProps) {
  const hasDetails = Boolean(input || output);
  return (
    <Collapsible.Root
      defaultOpen={defaultOpen}
      className={cn("pixel-box m-[3px] flex flex-col bg-well text-text", status === "error" && "[--pixel-line:var(--danger)]", className)}
    >
      <Collapsible.Trigger
        disabled={!hasDetails}
        className="flex cursor-pointer items-center gap-2 px-2.5 py-1.5 text-left text-sm disabled:cursor-default [&[data-state=open]>.chevron]:rotate-180"
      >
        <PixelIcon name="terminal" />
        <span className="min-w-0 flex-1 truncate font-mono font-semibold">{name}</span>
        {status === "running" && <TypingIndicator className="scale-75" />}
        <Badge variant={statusBadge[status]}>{statusLabel[status]}</Badge>
        {hasDetails && <span aria-hidden="true" className="chevron">▾</span>}
      </Collapsible.Trigger>
      <Collapsible.Content className="flex flex-col gap-2 border-t-[3px] border-line p-2.5 text-sm">
        {input && <Detail label="Entrada" value={input} />}
        {output && <Detail label="Saída" value={output} />}
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-semibold uppercase tracking-wider text-soft">{label}</span>
      <pre className="max-h-60 overflow-auto bg-window p-2 font-mono text-xs/relaxed">{value}</pre>
    </div>
  );
}
