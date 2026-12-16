import { useId, type ReactNode } from "react";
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

export function RadioGroup({ options, value, defaultValue, onValueChange, name, className }: RadioGroupProps) {
  const fallbackName = useId();
  return (
    <div role="radiogroup" className={cn("flex flex-col gap-2", className)}>
      {options.map((option) => (
        <label key={option.value} className="flex cursor-pointer items-center gap-2">
          <input
            type="radio"
            className="pixel-radio"
            name={name ?? fallbackName}
            value={option.value}
            disabled={option.disabled}
            checked={value === undefined ? undefined : value === option.value}
            defaultChecked={value === undefined ? defaultValue === option.value : undefined}
            onChange={() => onValueChange?.(option.value)}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
