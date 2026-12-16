import { Slider as Radix } from "radix-ui";
import { cn } from "./cn";

export type SliderProps = {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  "aria-label"?: string;
  className?: string;
};

export function Slider({ value, defaultValue, onValueChange, className, ...props }: SliderProps) {
  return (
    <Radix.Root
      value={value === undefined ? undefined : [value]}
      defaultValue={defaultValue === undefined ? undefined : [defaultValue]}
      onValueChange={([next]) => onValueChange?.(next)}
      className={cn("relative flex h-5 w-full touch-none items-center select-none data-[disabled]:opacity-60", className)}
      {...props}
    >
      <Radix.Track className="pixel-well relative mx-[3px] h-2.5 grow bg-well">
        <Radix.Range className="absolute h-full bg-lamp" />
      </Radix.Track>
      <Radix.Thumb aria-label={props["aria-label"]} className="pixel-raised block h-5 w-3.5 cursor-pointer bg-lamp" />
    </Radix.Root>
  );
}
