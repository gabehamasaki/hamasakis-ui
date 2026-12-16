import { cn } from "../components/cn";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../components/hover-card";
import { Progress } from "../components/progress";

const WARN_RATIO = 0.9;

const compact = new Intl.NumberFormat("pt-BR", { notation: "compact", maximumFractionDigits: 1 });
const percent = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 0 });

export type ContextUsage = { input: number; output: number; reasoning?: number; cached?: number };

export type ContextDetailsProps = {
  used: number;
  limit: number;
  usage: ContextUsage;
  /** Custo estimado da conversa até agora. */
  cost?: number;
  /** Moeda do custo (ISO 4217). */
  currency?: string;
  className?: string;
};

/** Porcentagem do contexto usada; ao passar o mouse, o detalhe de tokens e o custo. */
export function ContextDetails({ used, limit, usage, cost, currency = "USD", className }: ContextDetailsProps) {
  const ratio = used / limit;
  const full = ratio >= WARN_RATIO;
  const rows = [
    ["Entrada", usage.input],
    ["Saída", usage.output],
    ["Raciocínio", usage.reasoning],
    ["Cache", usage.cached],
  ].filter((row): row is [string, number] => row[1] !== undefined);

  return (
    <HoverCard openDelay={100}>
      <HoverCardTrigger asChild>
        <button
          type="button"
          aria-label={`Contexto: ${percent.format(ratio)} usado`}
          className={cn(
            "pixel-raised m-[3px] cursor-default px-1.5 text-xs font-semibold tabular-nums",
            full ? "bg-danger text-white" : "bg-key",
            className,
          )}
        >
          {percent.format(ratio)}
        </button>
      </HoverCardTrigger>
      <HoverCardContent className="flex flex-col gap-2 text-sm">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-semibold">Contexto</span>
          <span className={cn("text-xs tabular-nums", full ? "text-danger-text" : "text-soft")}>
            {compact.format(used)} / {compact.format(limit)}
          </span>
        </div>
        <Progress value={used} max={limit} aria-label="Uso do contexto" className={cn("h-3", full && "[&>div]:bg-danger")} />
        <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-soft">{label}</dt>
              <dd className="text-right tabular-nums">{compact.format(value)}</dd>
            </div>
          ))}
        </dl>
        {cost !== undefined && (
          <div className="flex justify-between border-t-[3px] border-line/40 pt-1.5">
            <span className="text-soft">Custo estimado</span>
            <span className="font-semibold tabular-nums">
              {new Intl.NumberFormat("pt-BR", { style: "currency", currency, maximumFractionDigits: 4 }).format(cost)}
            </span>
          </div>
        )}
      </HoverCardContent>
    </HoverCard>
  );
}
