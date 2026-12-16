import { Drawer as Vaul } from "vaul";
import type { ReactNode } from "react";

export const Drawer = Vaul.Root;
export const DrawerTrigger = Vaul.Trigger;
export const DrawerClose = Vaul.Close;

export function DrawerContent({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Vaul.Portal>
      <Vaul.Overlay className="fixed inset-0 z-40 bg-black/50" />
      <Vaul.Content
        aria-describedby={undefined}
        className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-w-xl flex-col gap-3 border-t-[3px] border-line bg-window p-4 text-text"
      >
        <div aria-hidden="true" className="mx-auto h-1.5 w-12 bg-line" />
        <Vaul.Title className="font-display text-xl/tight font-semibold">{title}</Vaul.Title>
        {children}
      </Vaul.Content>
    </Vaul.Portal>
  );
}
