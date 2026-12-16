import { DayPicker, type DayPickerProps } from "react-day-picker";
import { cn } from "./cn";

export type CalendarProps = DayPickerProps;

export function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col gap-4",
        month_caption: "flex h-8 items-center font-display font-semibold",
        nav: "absolute top-3 right-3 flex gap-1",
        button_previous: "cursor-pointer border-2 border-line bg-key px-2 hover:brightness-105",
        button_next: "cursor-pointer border-2 border-line bg-key px-2 hover:brightness-105",
        month_grid: "border-collapse",
        weekday: "size-9 text-sm font-semibold text-soft",
        day: "size-9 p-0 text-center",
        day_button: "size-9 cursor-pointer border-2 border-transparent hover:bg-bar",
        selected: "[&>button]:border-line [&>button]:bg-lamp [&>button]:font-bold [&>button]:text-on-lamp",
        today: "font-bold underline",
        outside: "text-soft opacity-60",
        disabled: "opacity-40",
        ...classNames,
      }}
      {...props}
    />
  );
}
