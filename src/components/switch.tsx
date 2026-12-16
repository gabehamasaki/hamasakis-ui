import { useState, type ComponentProps } from "react";
import { cn } from "./cn";

export type SwitchProps = Omit<ComponentProps<"button">, "onChange"> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

export function Switch({ checked, defaultChecked = false, onCheckedChange, className, ...props }: SwitchProps) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className={cn(
        "relative h-6 w-11 flex-none cursor-pointer border-2 border-line disabled:cursor-default disabled:opacity-60",
        on ? "bg-lamp" : "bg-well",
        className,
      )}
      onClick={() => {
        setInner(!on);
        onCheckedChange?.(!on);
      }}
      {...props}
    >
      <span className={cn("absolute top-0.5 size-4 border-2 border-line bg-key", on ? "right-0.5" : "left-0.5")} />
    </button>
  );
}
