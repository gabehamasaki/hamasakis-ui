import { useState, type ComponentProps } from "react";
import { cn } from "./cn";

const base =
  "cursor-pointer border-2 border-line px-3 py-1 font-semibold disabled:cursor-default disabled:opacity-60";

export type ToggleProps = Omit<ComponentProps<"button">, "onChange"> & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

export function Toggle({ pressed, defaultPressed = false, onPressedChange, className, ...props }: ToggleProps) {
  const [inner, setInner] = useState(defaultPressed);
  const on = pressed ?? inner;
  return (
    <button
      type="button"
      aria-pressed={on}
      className={cn(base, on ? "bg-lamp text-on-lamp" : "bg-key hover:brightness-105", className)}
      onClick={() => {
        setInner(!on);
        onPressedChange?.(!on);
      }}
      {...props}
    />
  );
}

export type ToggleGroupProps = {
  options: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
};

export function ToggleGroup({ options, value, onValueChange, className }: ToggleGroupProps) {
  return (
    <div role="group" className={cn("inline-flex", className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          className={cn(base, "-ml-0.5 first:ml-0", option.value === value ? "bg-lamp text-on-lamp" : "bg-key hover:brightness-105")}
          onClick={() => onValueChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
