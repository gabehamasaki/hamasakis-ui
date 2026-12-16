import { cn } from "./cn";

export type TabOption = { value: string; label: string };

export type TabsProps = {
  options: TabOption[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
};

export function Tabs({ options, value, onValueChange, className }: TabsProps) {
  return (
    <div role="tablist" className={cn("flex gap-1 py-1", className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={option.value === value}
          className={cn(
            "cursor-pointer px-2.5 py-1 hover:bg-bar/60",
            option.value === value && "bg-bar font-bold",
          )}
          onClick={() => onValueChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
