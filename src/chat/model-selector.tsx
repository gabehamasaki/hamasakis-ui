import { Popover } from "radix-ui";
import { useState } from "react";
import { Button } from "../components/button";
import { cn } from "../components/cn";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../components/command";
import { PixelIcon } from "../pixel-icon";

export type Model = { id: string; name: string; provider: string; description?: string };

export type ModelSelectorProps = {
  models: Model[];
  value: string;
  onValueChange: (id: string) => void;
  className?: string;
};

/** Escolha de modelo com busca, agrupada por provedor. */
export function ModelSelector({ models, value, onValueChange, className }: ModelSelectorProps) {
  const [open, setOpen] = useState(false);
  const current = models.find((model) => model.id === value);
  const providers = [...new Set(models.map((model) => model.provider))];

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <Button variant="ghost" size="sm" className={cn("flex items-center gap-1 self-start", className)} title="Escolher modelo">
          <span className="sr-only">Modelo: </span>
          {current?.name ?? "Modelo"}
          <PixelIcon name="chevron-down" />
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content align="start" sideOffset={6} className="z-50 m-[3px] w-72 max-w-[calc(100vw-2rem)] shadow-[6px_6px_0_rgb(0_0_0/0.35)]">
        <Command>
          <CommandInput placeholder="Buscar modelo…" />
          <CommandList>
            <CommandEmpty>Nenhum modelo encontrado.</CommandEmpty>
            {providers.map((provider) => (
              <CommandGroup key={provider} heading={provider}>
                {models
                  .filter((model) => model.provider === provider)
                  .map((model) => (
                    <CommandItem
                      key={model.id}
                      value={`${model.provider} ${model.name}`}
                      onSelect={() => {
                        onValueChange(model.id);
                        setOpen(false);
                      }}
                    >
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="font-semibold">{model.name}</span>
                        {model.description && <span className="truncate text-xs text-soft">{model.description}</span>}
                      </span>
                      {model.id === value && <PixelIcon name="check" />}
                    </CommandItem>
                  ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
