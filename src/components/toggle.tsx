import { Toggle as RadixToggle, ToggleGroup as RadixGroup } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

const item =
  "cursor-pointer border-2 border-line bg-key px-3 py-1 font-semibold hover:brightness-105 data-[disabled]:cursor-default data-[disabled]:opacity-60 data-[state=on]:bg-lamp data-[state=on]:text-on-lamp";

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
      className={cn("inline-flex", className)}
    >
      {options.map((option) => (
        <RadixGroup.Item key={option.value} value={option.value} className={cn(item, "-ml-0.5 first:ml-0")}>
          {option.label}
        </RadixGroup.Item>
      ))}
    </RadixGroup.Root>
  );
}
