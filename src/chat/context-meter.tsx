import { cn } from "../components/cn";
import { Progress } from "../components/progress";

const WARN_RATIO = 0.9;

const compact = new Intl.NumberFormat("pt-BR", { notation: "compact", maximumFractionDigits: 1 });

export type ContextMeterProps = { used: number; limit: number; className?: string };

/** Quanto da janela de contexto (tokens) já foi usado. Fica vermelho perto do limite. */
export function ContextMeter({ used, limit, className }: ContextMeterProps) {
  const full = used / limit >= WARN_RATIO;
  return (
    <div className={cn("flex min-w-32 items-center gap-2 text-xs", full ? "text-danger-text" : "text-soft", className)}>
      <Progress value={used} max={limit} aria-label="Uso do contexto" className={cn("h-3 flex-1", full && "[&>div]:bg-danger")} />
      <span className="tabular-nums whitespace-nowrap">
        {compact.format(used)} / {compact.format(limit)}
      </span>
    </div>
  );
}
