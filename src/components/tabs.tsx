import { Tabs as Radix } from "radix-ui";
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
    <Radix.Root value={value} onValueChange={onValueChange}>
      <Radix.List className={cn("flex gap-1 py-1", className)}>
        {options.map((option) => (
          <Radix.Trigger
            key={option.value}
            value={option.value}
            className="cursor-pointer px-2.5 py-1 hover:bg-bar/60 data-[state=active]:bg-bar data-[state=active]:font-bold"
          >
            {option.label}
          </Radix.Trigger>
        ))}
      </Radix.List>
    </Radix.Root>
  );
}
