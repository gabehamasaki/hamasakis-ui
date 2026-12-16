import { Button } from "../components/button";
import { cn } from "../components/cn";
import { PixelIcon } from "../pixel-icon";

export type CheckpointProps = {
  /** Ex.: "Antes de editar 3 arquivos". */
  label?: string;
  onRestore: () => void;
  className?: string;
};

/** Divisória no histórico que permite voltar a conversa até aquele ponto. */
export function Checkpoint({ label = "Checkpoint", onRestore, className }: CheckpointProps) {
  return (
    <div role="separator" aria-label={label} className={cn("flex items-center gap-2 text-xs text-soft", className)}>
      <PixelIcon name="bookmark" />
      <span className="whitespace-nowrap">{label}</span>
      <span aria-hidden="true" className="h-[3px] flex-1 bg-[repeating-linear-gradient(90deg,var(--line)_0_6px,transparent_6px_12px)] opacity-40" />
      <Button size="sm" variant="ghost" onClick={onRestore} className="flex items-center gap-1">
        <PixelIcon name="undo" />
        Restaurar
      </Button>
    </div>
  );
}
