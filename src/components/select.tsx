import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "./cn";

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
};

const trigger =
  "pixel-select flex w-full min-w-0 cursor-pointer items-center rounded-none border-2 border-line bg-well px-2 py-[7px] text-left font-normal text-text disabled:cursor-default disabled:opacity-60";

export function Select({
  options,
  value,
  defaultValue = "",
  onValueChange,
  name,
  placeholder = "Selecione",
  disabled,
  className,
}: SelectProps) {
  const [inner, setInner] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = value ?? inner;
  const selected = options.find((option) => option.value === current);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function openList() {
    setActive(Math.max(0, options.findIndex((option) => option.value === current)));
    setOpen(true);
  }

  function choose(option: SelectOption) {
    if (option.disabled) return;
    setInner(option.value);
    onValueChange?.(option.value);
    setOpen(false);
  }

  function move(step: number) {
    for (let i = 1; i <= options.length; i++) {
      const index = (active + step * i + options.length * i) % options.length;
      if (!options[index].disabled) return setActive(index);
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") return setOpen(false);
    if (event.key === "Tab") return setOpen(false);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) return openList();
      return move(event.key === "ArrowDown" ? 1 : -1);
    }
    if (event.key === "Home" && open) return setActive(0);
    if (event.key === "End" && open) return setActive(options.length - 1);
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!open) return openList();
      choose(options[active]);
    }
  }

  return (
    <div ref={root} className={cn("relative", className)} onKeyDown={onKeyDown}>
      {name && <input type="hidden" name={name} value={current} />}
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        disabled={disabled}
        className={trigger}
        onClick={() => (open ? setOpen(false) : openList())}
      >
        <span className={cn("truncate", !selected && "text-soft")}>{selected?.label ?? placeholder}</span>
      </button>
      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-full z-10 mt-1 max-h-60 overflow-y-auto border-2 border-line bg-well"
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              role="option"
              aria-selected={option.value === current}
              aria-disabled={option.disabled}
              className={cn(
                "cursor-pointer px-2 py-1.5",
                index === active && "bg-bar",
                option.value === current && "font-bold",
                option.disabled && "cursor-default opacity-50",
              )}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(option)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
