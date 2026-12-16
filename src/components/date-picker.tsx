import { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { cn } from "./cn";

export type DatePickerProps = {
  value?: Date;
  onValueChange: (value: Date | undefined) => void;
  placeholder?: string;
  className?: string;
};

export function DatePicker({ value, onValueChange, placeholder = "Escolha a data", className }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={cn(
          "flex w-full cursor-pointer items-center justify-between gap-2 border-2 border-line bg-well px-2 py-[7px] text-left",
          !value && "text-soft",
          className,
        )}
      >
        {value ? format(value, "dd/MM/yyyy") : placeholder}
        <span aria-hidden="true">▾</span>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={value}
          onSelect={(date) => {
            onValueChange(date);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
