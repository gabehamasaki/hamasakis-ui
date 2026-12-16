import { RadioGroup as Radix } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "./cn";

export type RadioOption = { value: string; label: ReactNode; disabled?: boolean };

export type RadioGroupProps = {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  className?: string;
};

export function RadioGroup({ options, className, ...props }: RadioGroupProps) {
  return (
    <Radix.Root className={cn("flex flex-col gap-2", className)} {...props}>
      {options.map((option) => (
        <label key={option.value} className="flex cursor-pointer items-center gap-2 has-[:disabled]:opacity-60">
          <Radix.Item
            value={option.value}
            disabled={option.disabled}
            className="grid size-5 flex-none cursor-pointer place-items-center border-2 border-line bg-well data-[disabled]:cursor-default"
          >
            <Radix.Indicator className="block size-2 bg-lamp" />
          </Radix.Item>
          {option.label}
        </label>
      ))}
    </Radix.Root>
  );
}
