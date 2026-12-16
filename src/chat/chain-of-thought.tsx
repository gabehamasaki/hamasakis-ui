import { Collapsible } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "../components/cn";
import { PixelIcon, type PixelIconName } from "../pixel-icon";
import { Shimmer } from "./shimmer";

export type ThoughtStep = {
  label: string;
  status: "pending" | "active" | "done";
  icon?: PixelIconName;
  /** Texto ou nó extra abaixo do passo. */
  detail?: ReactNode;
  /** Resultados de busca mostrados como etiquetas. */
  results?: { title: string; href: string }[];
};

export type ChainOfThoughtProps = {
  steps: ThoughtStep[];
  /** Título quando terminou, ex.: "Pensou em 4 passos". */
  title?: string;
  defaultOpen?: boolean;
  className?: string;
};

/** Raciocínio em passos: o que o modelo buscou, leu e concluiu. */
export function ChainOfThought({ steps, title, defaultOpen = false, className }: ChainOfThoughtProps) {
  const thinking = steps.some((step) => step.status === "active");
  const label = thinking ? "Pensando" : (title ?? `Pensou em ${steps.length} passos`);
  return (
    <Collapsible.Root defaultOpen={defaultOpen} className={cn("flex flex-col gap-2", className)}>
      <Collapsible.Trigger className="flex cursor-pointer items-center gap-1.5 self-start text-sm font-semibold text-soft hover:text-text [&[data-state=open]>svg]:rotate-180">
        <PixelIcon name="sparkles" />
        <Shimmer active={thinking}>{label}</Shimmer>
        <PixelIcon name="chevron-down" />
      </Collapsible.Trigger>
      <Collapsible.Content>
        <ol className="flex flex-col">
          {steps.map((step, index) => (
            <Step key={index} step={step} last={index === steps.length - 1} />
          ))}
        </ol>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

function Step({ step, last }: { step: ThoughtStep; last: boolean }) {
  return (
    <li className="flex gap-2.5">
      <div className="flex flex-col items-center">
        <span
          className={cn(
            "m-[3px] grid size-6 flex-none place-items-center [&_svg]:size-4",
            step.status === "pending" ? "pixel-well bg-well text-soft" : "pixel-raised bg-key",
            step.status === "active" && "bg-lamp text-on-lamp",
          )}
        >
          <PixelIcon name={step.icon ?? (step.status === "done" ? "check" : "message")} />
        </span>
        {!last && <span aria-hidden="true" className="w-[3px] flex-1 bg-line/40" />}
      </div>
      <div className={cn("flex min-w-0 flex-1 flex-col gap-1.5 pt-1", !last && "pb-3")}>
        {step.status === "active" ? <Shimmer className="text-sm">{step.label}</Shimmer> : <span className={cn("text-sm", step.status === "pending" && "text-soft")}>{step.label}</span>}
        {step.detail && <div className="text-sm text-soft">{step.detail}</div>}
        {step.results && step.results.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {step.results.map((result) => (
              <li key={result.href}>
                <a
                  href={result.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-raised m-[3px] block max-w-56 truncate bg-key px-1.5 text-xs hover:brightness-105"
                >
                  {result.title}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
