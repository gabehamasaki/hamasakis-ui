import { Toggle as RadixToggle, ToggleGroup as RadixGroup } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

const state =
  "cursor-pointer bg-key px-3 py-1 font-semibold hover:brightness-105 data-[disabled]:cursor-default data-[disabled]:opacity-60 data-[state=on]:bg-lamp data-[state=on]:text-on-lamp";

/* Cada opção é uma tecla: em relevo desligada, afundada ligada. */
const item = `${state} pixel-raised m-[3px] data-[state=on]:pixel-well`;

export function Toggle({ className, ...props }: ComponentProps<typeof RadixToggle.Root>) {
  return <RadixToggle.Root className={cn(item, className)} {...props} />;
}

export type ToggleGroupProps = {
  options: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
};

export function ToggleGroup({ options, value, onValueChange, className }: ToggleGroupProps) {
  return (
    <RadixGroup.Root
      type="single"
      value={value}
      onValueChange={(next) => next && onValueChange(next)}
      className={cn("inline-flex flex-wrap gap-1.5", className)}
    >
      {options.map((option) => (
        <RadixGroup.Item key={option.value} value={option.value} className={item}>
          {option.label}
        </RadixGroup.Item>
      ))}
    </RadixGroup.Root>
  );
}
