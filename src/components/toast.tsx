import { Toast as Radix } from "radix-ui";
import { useSyncExternalStore } from "react";
import { cn } from "./cn";

type ToastItem = { id: number; title: string; description?: string; variant: "default" | "destructive" };

let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit(next: ToastItem[]) {
  items = next;
  listeners.forEach((listener) => listener());
}

/** Chamável de qualquer lugar; renderizado pelo <Toaster /> montado uma vez no app. */
export function toast(title: string, options: { description?: string; variant?: ToastItem["variant"] } = {}) {
  emit([...items, { id: nextId++, title, description: options.description, variant: options.variant ?? "default" }]);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function Toaster() {
  const current = useSyncExternalStore(subscribe, () => items);
  return (
    <Radix.Provider swipeDirection="right" duration={4000}>
      {current.map((item) => (
        <Radix.Root
          key={item.id}
          onOpenChange={(open) => !open && emit(items.filter((other) => other.id !== item.id))}
          className={cn(
            "pixel-float m-[3px] flex flex-col gap-0.5 border-l-4 bg-well px-3 py-2 text-text",
            item.variant === "destructive" ? "border-l-danger" : "border-l-lamp-shade",
          )}
        >
          <Radix.Title className="font-semibold">{item.title}</Radix.Title>
          {item.description && <Radix.Description className="text-sm text-soft">{item.description}</Radix.Description>}
        </Radix.Root>
      ))}
      <Radix.Viewport className="fixed right-4 bottom-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2 outline-none" />
    </Radix.Provider>
  );
}
