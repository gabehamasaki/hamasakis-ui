import { Popover } from "radix-ui";
import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import { PixelIcon } from "../pixel-icon";
import { cn } from "./cn";

export type CascadeOption = {
  value: string;
  label: string;
  icon?: ReactNode;
  description?: string;
  /** Nível de 1 a `maxLevel`, desenhado como barrinhas (ex.: esforço). */
  level?: number;
  disabled?: boolean;
  children?: CascadeOption[];
};

export type CascadeColumn = {
  /** Nome acessível da coluna. */
  label: string;
  /** Mostra só o ícone (o rótulo continua lido por leitores de tela). */
  iconOnly?: boolean;
};

export type CascadeSelectProps = {
  columns: CascadeColumn[];
  options: CascadeOption[];
  /** Caminho escolhido, uma entrada por coluna: ["anthropic", "opus", "medium"]. */
  value: string[];
  onValueChange: (path: string[]) => void;
  /** Texto do gatilho. Padrão: rótulos do caminho separados por vírgula. */
  formatValue?: (path: CascadeOption[]) => string;
  maxLevel?: number;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
};

function resolvePath(options: CascadeOption[], path: string[]): CascadeOption[] {
  const found: CascadeOption[] = [];
  let level = options;
  for (const value of path) {
    const option = level.find((item) => item.value === value);
    if (!option) return found;
    found.push(option);
    level = option.children ?? [];
  }
  return found;
}

function LevelBars({ level, max }: { level: number; max: number }) {
  return (
    <span aria-hidden="true" className="flex h-3.5 flex-none items-end gap-[2px]">
      {Array.from({ length: max }, (_, index) => (
        <span key={index} style={{ height: `${40 + (index * 60) / Math.max(max - 1, 1)}%` }} className={cn("w-[3px]", index < level ? "bg-current" : "bg-current opacity-25")} />
      ))}
    </span>
  );
}

/** Select em colunas: cada escolha abre a próxima (provedor → modelo → esforço). Só folhas confirmam. */
export function CascadeSelect({
  columns,
  options,
  value,
  onValueChange,
  formatValue = (path) => path.map((option) => option.label).join(", "),
  maxLevel = 5,
  placeholder = "Selecione",
  disabled,
  className,
  "aria-label": ariaLabel,
}: CascadeSelectProps) {
  const [open, setOpen] = useState(false);
  const [trail, setTrail] = useState<string[]>(value);
  const panel = useRef<HTMLDivElement>(null);

  const selected = resolvePath(options, value);
  const triggerText = selected.length ? formatValue(selected) : placeholder;
  const trailOptions = resolvePath(options, trail);
  const levels = columns.map((_, index) => (index === 0 ? options : (trailOptions[index - 1]?.children ?? [])));
  const description = [...trailOptions].reverse().find((option) => option.description)?.description;
  const focusColumn = Math.min(trailOptions.length, columns.length - 1);

  function focusOption(column: number, optionValue: string) {
    requestAnimationFrame(() => {
      const list = panel.current?.querySelectorAll<HTMLElement>('[role="listbox"]')[column];
      const items = list?.querySelectorAll<HTMLElement>('[role="option"]') ?? [];
      [...items].find((item) => item.dataset.value === optionValue)?.focus();
    });
  }

  function expand(column: number, option: CascadeOption) {
    setTrail([...trail.slice(0, column), option.value]);
  }

  function choose(column: number, option: CascadeOption) {
    if (option.disabled) return;
    if (option.children?.length) {
      expand(column, option);
      return;
    }
    onValueChange([...trail.slice(0, column), option.value]);
    setOpen(false);
  }

  function enter(column: number, option: CascadeOption) {
    const first = option.children?.find((child) => !child.disabled);
    if (!first) return;
    expand(column, option);
    const remembered = option.children?.find((child) => child.value === trail[column + 1] && !child.disabled);
    focusOption(column + 1, (remembered ?? first).value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[role="option"]');
    if (!target) return;
    const column = Number(target.dataset.column);
    const items = levels[column].filter((item) => !item.disabled);
    const index = items.findIndex((item) => item.value === target.dataset.value);
    const current = items[index];
    if (!current) return;

    const move = (next: CascadeOption | undefined) => {
      if (!next) return;
      event.preventDefault();
      setTrail([...trail.slice(0, column), next.value]);
      focusOption(column, next.value);
    };

    if (event.key === "ArrowDown") return move(items[Math.min(index + 1, items.length - 1)]);
    if (event.key === "ArrowUp") return move(items[Math.max(index - 1, 0)]);
    if (event.key === "Home") return move(items[0]);
    if (event.key === "End") return move(items[items.length - 1]);
    if (event.key === "ArrowRight" && current.children?.length) {
      event.preventDefault();
      return enter(column, current);
    }
    if (event.key === "ArrowLeft" && column > 0) {
      event.preventDefault();
      focusOption(column - 1, trail[column - 1]);
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (current.children?.length) return enter(column, current);
      choose(column, current);
    }
  }

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        if (next) setTrail(value);
        setOpen(next);
      }}
    >
      <Popover.Trigger
        disabled={disabled}
        aria-label={ariaLabel && `${ariaLabel}: ${triggerText}`}
        className={cn(
          "flex w-full min-w-0 cursor-pointer items-center gap-2 pixel-well rounded-none bg-well px-2 py-[7px] text-left font-normal text-text data-[disabled]:cursor-default data-[disabled]:opacity-60",
          className,
        )}
      >
        {selected[0]?.icon}
        <span className={cn("min-w-0 flex-1 truncate", selected.length === 0 && "text-soft")}>{triggerText}</span>
        <PixelIcon name="chevron-down" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          ref={panel}
          align="start"
          sideOffset={6}
          aria-label={ariaLabel}
          onKeyDown={handleKeyDown}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            const last = resolvePath(options, value);
            const column = Math.max(last.length - 1, 0);
            focusOption(column, last[column]?.value ?? options.find((option) => !option.disabled)?.value ?? "");
          }}
          className="pixel-float z-50 m-[3px] w-[28rem] max-w-[calc(100vw-2rem)] bg-well text-text"
        >
          <div
            className="grid"
            style={{ gridTemplateColumns: columns.map((column) => (column.iconOnly ? "auto" : "minmax(0,1fr)")).join(" ") }}
          >
            {levels.map((items, column) => (
              <div
                key={column}
                role="listbox"
                aria-label={columns[column].label}
                aria-orientation="vertical"
                className={cn("max-h-60 min-w-0 overflow-y-auto p-1", column > 0 && "border-l-[3px] border-line")}
              >
                {items.map((option) => {
                  const inTrail = trail[column] === option.value;
                  const committed = value[column] === option.value;
                  const isFocusTarget = column === focusColumn && inTrail;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={committed}
                      aria-disabled={option.disabled || undefined}
                      aria-label={columns[column].iconOnly ? option.label : undefined}
                      title={columns[column].iconOnly ? option.label : undefined}
                      data-column={column}
                      data-value={option.value}
                      tabIndex={isFocusTarget || (column === focusColumn && !trail[column] && option === items.find((item) => !item.disabled)) ? 0 : -1}
                      onClick={() => choose(column, option)}
                      className={cn(
                        "flex w-full min-w-0 cursor-pointer items-center gap-2 px-2 py-1.5 text-left outline-none hover:bg-bar focus-visible:outline-3 focus-visible:-outline-offset-3 aria-disabled:cursor-default aria-disabled:opacity-50",
                        inTrail && "bg-bar font-semibold",
                        committed && "bg-lamp text-on-lamp shadow-[inset_0_-3px_0_var(--lamp-shade)] hover:bg-lamp",
                        columns[column].iconOnly && "justify-center",
                      )}
                    >
                      {option.icon}
                      {!columns[column].iconOnly && <span className="min-w-0 flex-1 truncate">{option.label}</span>}
                      {option.level !== undefined && <LevelBars level={option.level} max={maxLevel} />}
                      {option.children?.length && !columns[column].iconOnly ? <PixelIcon name="chevron-right" /> : null}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          {description && <p className="border-t-[3px] border-line bg-bar px-3 py-1.5 text-xs text-soft">{description}</p>}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
