import { Button } from "../components/button";
import { cn } from "../components/cn";

export type BranchPickerProps = {
  /** Posição atual, começando em 0. */
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
};

/** Navega entre versões de uma resposta: ◂ 2/3 ▸. */
export function BranchPicker({ index, total, onPrev, onNext, className }: BranchPickerProps) {
  if (total <= 1) return null;
  return (
    <div className={cn("flex items-center gap-1 text-sm", className)}>
      <Button size="sm" variant="ghost" onClick={onPrev} disabled={index === 0} aria-label="Versão anterior">◂</Button>
      <span className="tabular-nums text-soft">{index + 1}/{total}</span>
      <Button size="sm" variant="ghost" onClick={onNext} disabled={index === total - 1} aria-label="Próxima versão">▸</Button>
    </div>
  );
}
