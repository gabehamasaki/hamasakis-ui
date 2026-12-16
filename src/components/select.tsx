import { Select as Radix } from "radix-ui";
import { cn } from "./cn";
import { menuItem, surface } from "./overlay-styles";

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  /** Nome acessível quando não há <label> em volta. */
  "aria-label"?: string;
};

export function Select({ options, placeholder = "Selecione", className, defaultValue, "aria-label": ariaLabel, ...props }: SelectProps) {
  return (
    <Radix.Root defaultValue={defaultValue || undefined} {...props}>
      <Radix.Trigger
        aria-label={ariaLabel}
        className={cn(
          "flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 pixel-well rounded-none bg-well px-2 py-[7px] text-left font-normal text-text data-[disabled]:cursor-default data-[disabled]:opacity-60 data-[placeholder]:text-soft",
          className,
        )}
      >
        <Radix.Value placeholder={placeholder} />
        <Radix.Icon aria-hidden="true">▾</Radix.Icon>
      </Radix.Trigger>
      <Radix.Portal>
        <Radix.Content position="popper" sideOffset={4} className={cn(surface, "max-h-60 min-w-[var(--radix-select-trigger-width)]")}>
          <Radix.Viewport>
            {options.map((option) => (
              <Radix.Item
                key={option.value}
                value={option.value}
                disabled={option.disabled}
                className={cn(menuItem, "data-[state=checked]:font-bold")}
              >
                <Radix.ItemText>{option.label}</Radix.ItemText>
              </Radix.Item>
            ))}
          </Radix.Viewport>
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  );
}
