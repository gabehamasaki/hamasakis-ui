import { Toggle as RadixToggle, ToggleGroup as RadixGroup } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "./cn";

const state =
  "cursor-pointer bg-key px-3 py-1 font-semibold hover:brightness-105 data-[disabled]:cursor-default data-[disabled]:opacity-60 data-[state=on]:bg-lamp data-[state=on]:text-on-lamp";

/* Solto, é uma tecla: em relevo desligado, afundado ligado. */
const item = `${state} pixel-raised m-[3px] data-[state=on]:pixel-well`;

/* No grupo, a moldura é do grupo e as teclas se separam por uma linha. */
const groupItem = `${state} border-l-[3px] border-line first:border-l-0 shadow-[inset_0_-3px_0_rgb(0_0_0/0.25)] data-[state=on]:shadow-[inset_0_3px_0_rgb(0_0_0/0.25)]`;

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
      className={cn("pixel-box m-[3px] inline-flex", className)}
    >
      {options.map((option) => (
        <RadixGroup.Item key={option.value} value={option.value} className={groupItem}>
          {option.label}
        </RadixGroup.Item>
      ))}
    </RadixGroup.Root>
  );
}
