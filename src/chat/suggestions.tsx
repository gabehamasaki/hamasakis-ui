import { Button } from "../components/button";
import { cn } from "../components/cn";

export type SuggestionsProps = { items: string[]; onSelect: (item: string) => void; className?: string };

/** Atalhos de prompt clicáveis. */
export function Suggestions({ items, onSelect, className }: SuggestionsProps) {
  return (
    <div className={cn("flex flex-wrap justify-center", className)}>
      {items.map((item) => (
        <Button key={item} size="sm" onClick={() => onSelect(item)} className="text-left font-normal">
          {item}
        </Button>
      ))}
    </div>
  );
}
