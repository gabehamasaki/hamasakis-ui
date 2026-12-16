import { DayPicker, type DayPickerProps } from "react-day-picker";
import { ptBR } from "react-day-picker/locale";
import { cn } from "./cn";

export type CalendarProps = DayPickerProps;

export function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      locale={ptBR}
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col gap-4",
        month_caption: "flex h-8 items-center font-display font-semibold",
        nav: "absolute top-3 right-3 flex gap-1",
        button_previous: "pixel-raised m-[3px] cursor-pointer bg-key px-2 pb-0.5 hover:brightness-105",
        button_next: "pixel-raised m-[3px] cursor-pointer bg-key px-2 pb-0.5 hover:brightness-105",
        month_grid: "border-collapse",
        weekday: "size-9 text-sm font-semibold text-soft",
        day: "size-9 p-0 text-center",
        day_button: "size-9 cursor-pointer hover:bg-bar",
        selected: "[&>button]:pixel-box [&>button]:bg-lamp [&>button]:font-bold [&>button]:text-on-lamp",
        today: "font-bold underline",
        outside: "text-soft",
        disabled: "opacity-40",
        ...classNames,
      }}
      {...props}
    />
  );
}
